import { useState } from "react";
import { opslag, leesGegevens, bewaarGegevens } from "./opslag";
import { resortData } from "./gegevens";
import { resorts, labels, useStatussen } from "./beschikbaarheid";
const informatie = {
  azure: {
    locatie: "Zuid-Frankrijk · Côte d’Azur",
    extra: ["Suites & privévilla’s", "Spa aan zee"],
  },
  alpine: {
    locatie: "Oostenrijk · Tirol",
    extra: ["Chalets & penthouses", "Mountain wellness"],
  },
  dune: {
    locatie: "Nederland · Zeeland",
    extra: ["Beach houses & lofts", "Chef’s table aan het strand"],
  },
  forest: {
    locatie: "Nederland · Veluwe",
    extra: ["Villa’s & lodges", "Private nature dining"],
  },
};

export default function Resorts({ tekst }) {
  const [status] = useStatussen();
  const [filter, setFilter] = useState("all");
  const [favorieten, setFavorieten] = useState(() =>
    leesGegevens(opslag.favorieten, []),
  );
  function wisselFavoriet(nummer) {
    const nieuw = favorieten.includes(nummer)
      ? favorieten.filter((n) => n !== nummer)
      : [...favorieten, nummer];
    setFavorieten(nieuw);
    bewaarGegevens(opslag.favorieten, nieuw);
  }
  return (
    <main id="main">
      <section className="section resorts-section" id="resorts">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">{tekst.resortsEyebrow}</p>
            <h2>{tekst.resortsTitle}</h2>
          </div>
          <div
            className="filter-group"
            role="group"
            aria-label="Filter resorts"
          >
            <button
              className={
                filter === "all" ? "filter-button active" : "filter-button"
              }
              type="button"
              data-filter="all"
              onClick={() => setFilter("all")}
            >
              Alle
            </button>
            <button
              className={
                filter === "available"
                  ? "filter-button active"
                  : "filter-button"
              }
              type="button"
              data-filter="available"
              onClick={() => setFilter("available")}
            >
              Beschikbaar
            </button>
            <button
              className={
                filter === "full" ? "filter-button active" : "filter-button"
              }
              type="button"
              data-filter="full"
              onClick={() => setFilter("full")}
            >
              Vol
            </button>
          </div>
        </div>

        <div className="resort-grid">
          {resorts.map((id, index) => {
            const resort = resortData[id];
            const info = informatie[id];
            const vol = status[id] === "full";
            const categorie = vol ? "full" : "available";
            const verborgen = filter !== "all" && filter !== categorie;
            const nummer = String(index);
            const favoriet = favorieten.includes(nummer);
            return (
              <article
                key={id}
                className={
                  "resort-card resort-" +
                  id +
                  " reveal" +
                  (verborgen ? " hidden" : "")
                }
                data-status={categorie}
              >
                <div className="card-topline">
                  <span className={"status " + status[id]}>
                    {labels[status[id]]}
                  </span>
                  <button
                    type="button"
                    className={favoriet ? "favorite active" : "favorite"}
                    aria-label={"Favoriet " + resort.name}
                    aria-pressed={favoriet}
                    onClick={() => wisselFavoriet(nummer)}
                  >
                    {favoriet ? "♥" : "♡"}
                  </button>
                </div>
                <div className="card-number">0{index + 1}</div>
                <div className="card-content">
                  <p>{info.locatie}</p>
                  <h3>{resort.name}</h3>
                  <ul>
                    {info.extra.map((regel) => (
                      <li key={regel}>{regel}</li>
                    ))}
                    <li>
                      Vanaf €{resort.basePrice.toLocaleString("nl-NL")} per week
                    </li>
                  </ul>
                  <a
                    className="card-link"
                    href={vol ? "contact.html" : "boeken.html?resort=" + id}
                  >
                    {vol ? "Neem contact op ↗" : "Kies dit resort ↗"}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
