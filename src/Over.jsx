export default function Over() {
  return (
    <main id="main">
      <section className="section about-section" id="over">
        <div className="about-card reveal">
          <p className="eyebrow">Sinds de nieuwe koers</p>
          <h2>Vier parken, één standaard</h2>
          <p>
            Port of Troy verbindt vier luxe resorts in één overzichtelijke
            reiservaring. Bezoekers vergelijken het aanbod, terwijl medewerkers
            reserveringen en aankomsten vanuit één beheerdersomgeving volgen.
          </p>
          <a className="text-link" href="admin.html">
            Open beheer ↗
          </a>
        </div>
        <div className="principles reveal">
          <article>
            <span>01</span>
            <h3>Exclusiviteit</h3>
            <p>Rust, ruimte en aandacht voor detail.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Volledige service</h3>
            <p>Van aankomst tot vertrek persoonlijk geregeld.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Privacy</h3>
            <p>
              Alleen ingelogde beheerders kunnen het reserveringsoverzicht
              bekijken.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
