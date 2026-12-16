export default function Faciliteiten({ tekst }) {
  return (
    <main id="main">
      <section className="section facilities" id="faciliteiten">
        <div className="section-heading reveal">
          <div>
            <p className="eyebrow">{tekst.facilitiesEyebrow}</p>
            <h2>{tekst.facilitiesTitle}</h2>
          </div>
          <p>{tekst.facilitiesCopy}</p>
        </div>
        <div className="facility-list">
          <article className="facility reveal">
            <span>01</span>
            <h3>Spa & wellness</h3>
            <p>Sauna’s, massages en privébehandelingen.</p>
          </article>
          <article className="facility reveal">
            <span>02</span>
            <h3>Gastronomie</h3>
            <p>Restaurants, catering en chef’s tables.</p>
          </article>
          <article className="facility reveal">
            <span>03</span>
            <h3>Sport & adventure</h3>
            <p>Watersport, wandelen en begeleide activiteiten.</p>
          </article>
          <article className="facility reveal">
            <span>04</span>
            <h3>Entertainment</h3>
            <p>Live avonden en lokale ervaringen.</p>
          </article>
          <article className="facility reveal">
            <span>05</span>
            <h3>Butlerservice</h3>
            <p>Eén vast aanspreekpunt voor jouw verblijf.</p>
          </article>
          <article className="facility reveal">
            <span>06</span>
            <h3>Zorg op aanvraag</h3>
            <p>Ondersteuning via de Troy Zorggroep.</p>
          </article>
        </div>
      </section>
    </main>
  );
}
