import { useEffect, useState } from "react";
import { api } from "./api";
import Beheer from "./Beheer";

export default function Login() {
  const [gegevens, setGegevens] = useState(null);
  const [fout, setFout] = useState("");
  async function ververs() {
    try {
      setGegevens(await api("beheer"));
    } catch {
      setGegevens(null);
    }
  }
  useEffect(() => {
    ververs();
    const timer = setInterval(() => {
      if (
        document.visibilityState === "visible" &&
        document.querySelector("#dashboard")
      )
        ververs();
    }, 5000);
    window.addEventListener("pageshow", ververs);
    window.addEventListener("focus", ververs);
    return () => {
      clearInterval(timer);
      window.removeEventListener("pageshow", ververs);
      window.removeEventListener("focus", ververs);
    };
  }, []);
  async function inloggen(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try {
      await api("login", Object.fromEntries(data));
      setFout("");
      await ververs();
    } catch (e) {
      setFout(e.message);
    }
  }
  async function uitloggen() {
    try {
      await api("logout", {});
      setGegevens(null);
    } catch {
      alert("Uitloggen mislukt. Controleer de verbinding.");
    }
  }
  if (gegevens)
    return <Beheer {...gegevens} ververs={ververs} uitloggen={uitloggen} />;
  return (
    <main className="login">
      <form onSubmit={inloggen}>
        <img src="assets/port-of-troy-logo.png" alt="Port of Troy" width="82" />
        <h1>Beheer</h1>
        <label>
          Gebruikersnaam
          <input required name="naam" autoComplete="username" />
        </label>
        <label>
          Wachtwoord
          <input
            required
            type="password"
            name="wachtwoord"
            autoComplete="current-password"
          />
        </label>
        <button>Inloggen</button>
        <p role="alert">{fout}</p>
        <a href="index.html">Terug naar de website</a>
      </form>
    </main>
  );
}
