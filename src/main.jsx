import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import Navigatie, { Voettekst } from "./Navigatie";
import { translations } from "./gegevens";
import Home from "./Home";
import Resorts from "./Resorts";
import Boeken from "./Boeken";
import Contact from "./Contact";
import Over from "./Over";
import Faciliteiten from "./Faciliteiten";
import Aanbiedingen from "./Aanbiedingen";
import Beheer from "./Login";

// De HTML-bestandsnaam bepaalt welke React-pagina we tonen.
const paginas = {
  "index.html": Home,
  "resorts.html": Resorts,
  "boeken.html": Boeken,
  "contact.html": Contact,
  "over.html": Over,
  "faciliteiten.html": Faciliteiten,
  "aanbiedingen.html": Aanbiedingen,
  "admin.html": Beheer,
};
const Pagina = paginas[location.pathname.split("/").pop()] || Home;

function Website() {
  const [taal, setTaal] = useState("nl");
  const tekst = translations[taal];
  function wisselTaal() {
    const volgende = taal === "nl" ? "en" : "nl";
    document.documentElement.lang = volgende;
    setTaal(volgende);
  }

  // Toon elk onderdeel zodra het in beeld komt.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (items) => {
        for (const item of items) {
          if (item.isIntersecting) {
            item.target.classList.add("visible");
            observer.unobserve(item.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    document
      .querySelectorAll(".reveal")
      .forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  if (Pagina === Beheer) return <Beheer />;
  return (
    <>
      <Navigatie tekst={tekst} wisselTaal={wisselTaal} />
      <Pagina tekst={tekst} />
      <Voettekst />
    </>
  );
}
createRoot(document.getElementById("root")).render(<Website />);
