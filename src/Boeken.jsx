import { useState } from "react";
import { api } from "./api";
import { resortData } from "./gegevens";
import { resorts, useStatussen } from "./beschikbaarheid";

export default function Boeken({ tekst }) {
  const [status] = useStatussen();
  const vooraf = new URLSearchParams(location.search).get("resort");
  const [keuze, setKeuze] = useState(resorts.includes(vooraf) ? vooraf : "");
  const resortKey = status[keuze] === "full" ? "" : keuze;
  const [melding, setMelding] = useState("");
  const [fout, setFout] = useState(false);
  const morgen = new Date();
  morgen.setDate(morgen.getDate() + 1);
  const minimum = [
    morgen.getFullYear(),
    String(morgen.getMonth() + 1).padStart(2, "0"),
    String(morgen.getDate()).padStart(2, "0"),
  ].join("-");
  async function boekVerblijf(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const selectedFacilities = data.getAll("facilities");
    try {
      const { price } = await api("boeken", {
        name: data.get("name"),
        resort: resortKey,
        accommodation: data.get("verblijf"),
        start: data.get("aankomst"),
        weeks: Number(data.get("weken")),
        guests: Number(data.get("gasten")),
        facilities: selectedFacilities,
      });
      let bericht = `Beschikbaar! Reservering opgeslagen. Prijsindicatie: €${price.toLocaleString("nl-NL")}.`;
      if (selectedFacilities.length) {
        bericht +=
          " Faciliteiten zijn aangevraagd; beschikbaarheid en eventuele kosten worden nog bevestigd.";
      }
      setFout(false);
      setMelding(bericht);
    } catch (e) {
      setFout(true);
      setMelding(e.status ? e.message : "Geen verbinding met de server.");
    }
  }

  return (
    <main id="main">
      <section className="section booking-section" id="boeken">
        <div className="booking-copy reveal">
          <p className="eyebrow">{tekst.bookingEyebrow}</p>
          <h2>{tekst.bookingTitle}</h2>
          <p>{tekst.bookingCopy}</p>
          <div className="booking-benefits">
            <span>Geen dubbele boekingen</span>
            <span>Directe prijsindicatie</span>
            <span>Gedeelde beschikbaarheid</span>
          </div>
        </div>

        <form
          className="booking-form reveal"
          id="booking-form"
          onSubmit={boekVerblijf}
        >
          <label>
            Naam van de hoofdgast (gebruik een testnaam)
            <input required name="name" autoComplete="name" maxLength={100} />
          </label>
          <label>
            Resort
            <select
              id="resort-select"
              required
              value={resortKey}
              onChange={(e) => {
                setKeuze(e.target.value);
                setMelding("");
              }}
            >
              <option value="">Maak een keuze</option>
              {resorts.map((id) => (
                <option key={id} value={id} disabled={status[id] === "full"}>
                  {resortData[id].name}
                  {status[id] === "full" ? " — vol" : ""}
                </option>
              ))}
            </select>
          </label>

          <label>
            Accommodatie
            <select
              id="accommodation-select"
              key={resortKey}
              name="verblijf"
              required
            >
              <option value="">
                {resortKey ? "Maak een keuze" : "Kies eerst een resort"}
              </option>
              {resortData[resortKey]?.accommodations.map((naam) => (
                <option key={naam}>{naam}</option>
              ))}
            </select>
          </label>

          <div className="form-row">
            <label>
              Aankomst
              <input
                id="arrival-date"
                name="aankomst"
                min={minimum}
                type="date"
                required
              />
            </label>
            <label>
              Aantal weken
              <select id="weeks" name="weken" required>
                <option value="1">1 week</option>
                <option value="2">2 weken</option>
                <option value="3">3 weken</option>
              </select>
            </label>
          </div>

          <label>
            Aantal gasten
            <input
              id="guests"
              type="number"
              min="1"
              max="8"
              name="gasten"
              defaultValue="2"
              required
            />
          </label>

          <fieldset className="booking-facilities">
            <legend>Extra faciliteiten aanvragen</legend>
            <p>
              Kies wat je tijdens je verblijf wilt gebruiken. We bevestigen de
              mogelijkheden en eventuele kosten persoonlijk.
            </p>
            <label className="checkbox-label">
              <input type="checkbox" name="facilities" value="Spa & wellness" />
              <span>Spa & wellness</span>
            </label>
            <label className="checkbox-label">
              <input type="checkbox" name="facilities" value="Gastronomie" />
              <span>Gastronomie</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="facilities"
                value="Sport & adventure"
              />
              <span>Sport & adventure</span>
            </label>
            <label className="checkbox-label">
              <input type="checkbox" name="facilities" value="Entertainment" />
              <span>Entertainment</span>
            </label>
            <label className="checkbox-label">
              <input type="checkbox" name="facilities" value="Butlerservice" />
              <span>Butlerservice</span>
            </label>
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="facilities"
                value="Zorg op aanvraag"
              />
              <span>Zorg op aanvraag</span>
            </label>
          </fieldset>

          <button className="button button-full" type="submit">
            Controleer en reserveer
          </button>
          <p
            className={fout ? "form-message error" : "form-message success"}
            id="booking-message"
            aria-live="polite"
          >
            {melding}
          </p>
        </form>
      </section>
    </main>
  );
}

