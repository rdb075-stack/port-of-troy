export default function Home({ tekst }) {
  return (
    <main id="main">
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content reveal">
          <p className="eyebrow">{tekst.heroEyebrow}</p>
          <h1>{tekst.heroTitle}</h1>
          <p className="hero-copy">{tekst.heroCopy}</p>
          <div className="hero-actions">
            <a className="button" href="resorts.html">
              {tekst.discoverResorts}
            </a>
            <a className="text-link light" href="boeken.html">
              {tekst.checkAvailability}
            </a>
          </div>
        </div>
        <aside className="hero-card reveal" aria-label="Port of Troy voordelen">
          <span>01</span>
          <p>{tekst.heroCard}</p>
        </aside>
      </section>
      <section className="trust-bar" aria-label="Belangrijkste voordelen">
        <span>✓ 25+ doelgroep</span>
        <span>✓ Veilige reservering</span>
        <span>✓ Prijzen per week</span>
        <span>✓ Persoonlijke service</span>
      </section>
      <section className="section intro reveal">
        <div>
          <p className="eyebrow">{tekst.introEyebrow}</p>
          <h2>{tekst.introTitle}</h2>
        </div>
        <p>{tekst.introCopy}</p>
      </section>
    </main>
  );
}
