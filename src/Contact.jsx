import { useState } from "react";
import { api } from "./api";

export default function Contact() {
  const [bericht, setBericht] = useState("");
  async function verstuur(event) {
    event.preventDefault();
    const form = event.currentTarget;

    const data = new FormData(form);
    try {
      await api("contact", {
        ...Object.fromEntries(data),
        akkoord: data.has("akkoord"),
      });
      setBericht("Bedankt! Je aanvraag staat in het beheeroverzicht.");
      form.reset();
    } catch (e) {
      setBericht(e.status ? e.message : "Geen verbinding met de server.");
    }
  }
  return (
    <main id="main">
      <section className="section contact-section" id="contact">
        <div className="contact-copy reveal">
          <p className="eyebrow">Persoonlijk reisadvies</p>
          <h2>Vertel ons wat jouw ideale verblijf bijzonder maakt</h2>
          <p>
            Vraag advies, bespreek aanvullende zorg of meld je aan voor een
            volgeboekt resort.
          </p>
          <p className="privacy-note">
            Je aanvraag komt in de database van het schoolproject. Gebruik
            alleen testgegevens.
          </p>
        </div>
        <form
          className="contact-form reveal"
          id="contact-form"
          onSubmit={verstuur}
        >
          <label>
            Naam
            <input type="text" name="name" autoComplete="name" required />
          </label>
          <label>
            E-mail
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            Onderwerp
            <select name="subject" required>
              <option value="">Maak een keuze</option>
              <option>Reisadvies</option>
              <option>Wachtlijst Forest Estate</option>
              <option>Zorg of toegankelijkheid</option>
              <option>Groepsverblijf</option>
            </select>
          </label>
          <label>
            Bericht<textarea name="message" rows="5" required></textarea>
          </label>
          <label className="checkbox-label">
            <input type="checkbox" name="akkoord" required />
            <span>
              Ik ga akkoord met het opslaan van mijn aanvraag in deze demo.
            </span>
          </label>
          <button className="button button-dark" type="submit">
            Verstuur aanvraag
          </button>
          <p
            className="form-message success"
            id="contact-message"
            aria-live="polite"
          >
            {bericht}
          </p>
        </form>
      </section>
    </main>
  );
}
