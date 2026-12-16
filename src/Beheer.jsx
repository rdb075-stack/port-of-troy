import { useState } from "react";
import { api } from "./api";
import { resortData } from "./gegevens";
import { resorts, labels, kleuren, useStatussen } from "./beschikbaarheid";
function csvVeld(waarde) {
  return '"' + String(waarde).replaceAll('"', '""') + '"';
}

function downloadBoekingen(boekingen) {
  if (!boekingen.length) return;
  const kop = [
    "Resort",
    "Accommodatie",
    "Aankomst",
    "Vertrek",
    "Gasten",
    "Prijs",
  ];
  const regels = [kop.map(csvVeld).join(",")];
  for (const boeking of boekingen) {
    const waarden = [
      boeking.resortName,
      boeking.accommodation,
      boeking.start,
      boeking.end,
      boeking.guests,
      boeking.price,
    ];
    regels.push(waarden.map(csvVeld).join(","));
  }
  const bestand = new Blob([regels.join("\n")], {
    type: "text/csv;charset=utf-8",
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(bestand);
  link.download = "port-of-troy-reserveringen.csv";
  link.click();
  URL.revokeObjectURL(link.href);
}

export default function Beheer({ boekingen, berichten, ververs, uitloggen }) {
  const [status, setStatus] = useStatussen();
  const [melding, setMelding] = useState(
    "Je keuze geldt voor alle bezoekers van deze server.",
  );
  const beschikbaar = resorts.filter((id) => status[id] !== "full").length;
  let gasten = 0,
    omzet = 0;
  for (const boeking of boekingen) {
    gasten += boeking.guests;
    omzet += boeking.price;
  }
  async function wijzigStatus(id, waarde) {
    try {
      setStatus(await api("beheer/status", { id, waarde }));
      setMelding("Beschikbaarheid opgeslagen.");
    } catch (e) {
      setMelding("Opslaan mislukt.");
      await ververs();
    }
  }
  async function verwijder(naam, id, vraag) {
    if (!confirm(vraag)) return;
    try {
      await api("beheer/" + naam + "/verwijder", { id });
    } catch {
      alert("Verwijderen mislukt.");
    }
    await ververs();
  }
  return (
    <>
      <aside className="sidebar">
        <a className="admin-brand" href="index.html">
          <img src="assets/port-of-troy-logo.png" alt="" />
          <strong>Port of Troy</strong>
        </a>
        <nav>
          <a className="active" href="#dashboard">
            Overzicht
          </a>
          <a href="#bookings">Reserveringen</a>
          <a href="#contacts">Contactaanvragen</a>
          <a href="#resorts">Resorts</a>
          <a href="index.html">Bekijk website ↗</a>
        </nav>
        <p>
          <button id="logout" onClick={uitloggen}>
            Uitloggen
          </button>
        </p>
      </aside>
      <main>
        <header className="admin-header">
          <div>
            <p>
              {new Date().toLocaleDateString("nl-NL", { dateStyle: "full" })}
            </p>
            <h1>Beheer</h1>
          </div>
          <span className="admin-user">A</span>
        </header>

        <section className="stats" id="dashboard">
          <article>
            <span>Reserveringen</span>
            <strong id="booking-count">{boekingen.length}</strong>
            <small>in de database</small>
          </article>
          <article>
            <span>Gasten</span>
            <strong id="guest-count">{gasten}</strong>
            <small>in reserveringen</small>
          </article>
          <article>
            <span>Omzetindicatie</span>
            <strong id="revenue-count">€{omzet.toLocaleString("nl-NL")}</strong>
            <small>geen echte betalingen</small>
          </article>
          <article>
            <span>Beschikbare resorts</span>
            <strong>
              {beschikbaar} / {resorts.length}
            </strong>
            <small>Volgens jouw beschikbaarheidsinstellingen</small>
          </article>
        </section>

        <section className="panel" id="bookings">
          <div className="panel-heading">
            <div>
              <p>Reserveringssysteem</p>
              <h2>Komende reserveringen</h2>
            </div>
            <button
              id="export-button"
              onClick={() => downloadBoekingen(boekingen)}
              type="button"
            >
              Exporteer CSV
            </button>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Hoofdgast</th>
                  <th>Resort</th>
                  <th>Accommodatie</th>
                  <th>Aankomst</th>
                  <th>Gasten</th>
                  <th>Faciliteiten</th>
                  <th>Indicatie</th>
                  <th>Acties</th>
                </tr>
              </thead>
              <tbody id="booking-table">
                {boekingen.map((b) => (
                  <tr key={b.id}>
                    <td>{b.name}</td>
                    <td>{b.resortName}</td>
                    <td>{b.accommodation}</td>
                    <td>{new Date(b.start).toLocaleDateString("nl-NL")}</td>
                    <td>{b.guests}</td>
                    <td>{b.facilities?.join(", ") || "Geen"}</td>
                    <td>€{b.price.toLocaleString("nl-NL")}</td>
                    <td>
                      <button
                        className="delete-booking"
                        onClick={() =>
                          verwijder(
                            "boekingen",
                            b.id,
                            "Reservering bij " + b.resortName + " verwijderen?",
                          )
                        }
                      >
                        Verwijderen
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p
              className="empty-state"
              id="empty-state"
              hidden={boekingen.length > 0}
            >
              Nog geen reserveringen. Maak er één op de bezoekerswebsite.
            </p>
          </div>
        </section>

        <section className="panel" id="contacts">
          <div className="panel-heading">
            <div>
              <p>Berichten van gasten</p>
              <h2>Contactaanvragen</h2>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Ontvangen</th>
                  <th>Naam</th>
                  <th>E-mail</th>
                  <th>Onderwerp</th>
                  <th>Bericht</th>
                  <th>Acties</th>
                </tr>
              </thead>
              <tbody id="contact-table">
                {berichten.map((b) => (
                  <tr key={b.id}>
                    <td>{new Date(b.createdAt).toLocaleString("nl-NL")}</td>
                    <td>{b.name}</td>
                    <td>{b.email}</td>
                    <td>{b.subject}</td>
                    <td>{b.message}</td>
                    <td>
                      <button
                        className="delete-booking"
                        onClick={() =>
                          verwijder(
                            "berichten",
                            b.id,
                            "Contactaanvraag van " + b.name + " verwijderen?",
                          )
                        }
                      >
                        Verwijderen
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p
              className="empty-state"
              id="contact-empty-state"
              hidden={berichten.length > 0}
            >
              Nog geen contactaanvragen.
            </p>
          </div>
        </section>

        <section className="panel" id="resorts">
          <div className="panel-heading">
            <div>
              <p>Parkstatus</p>
              <h2>Beschikbaarheid per resort</h2>
            </div>
          </div>
          <div className="resort-status-list">
            {resorts.map((id) => (
              <article key={id}>
                <span className={"dot " + kleuren[status[id]]}></span>
                <div>
                  <strong>{resortData[id].name}</strong>
                  <small>{labels[status[id]]}</small>
                </div>
                <select
                  aria-label={"Beschikbaarheid " + resortData[id].name}
                  value={status[id]}
                  onChange={(e) => wijzigStatus(id, e.target.value)}
                >
                  {Object.entries(labels).map(([code, naam]) => (
                    <option key={code} value={code}>
                      {naam}
                    </option>
                  ))}
                </select>
              </article>
            ))}
          </div>
          <p role="status">{melding}</p>
        </section>
      </main>
    </>
  );
}
