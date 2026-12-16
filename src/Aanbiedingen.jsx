export default function Aanbiedingen() {
  return (
    <main id="main">
      <section className="offer-section" id="aanbiedingen">
        <div className="offer-image" aria-hidden="true"></div>
        <div className="offer-content reveal">
          <p className="eyebrow light">Seasonal experience</p>
          <h2>Wellnessweek voor twee</h2>
          <p>
            Zeven nachten, dagelijks ontbijt en twee wellnessbehandelingen.
            Geldig op geselecteerde weken bij Azure Bay en Alpine Crown.
          </p>
          <div className="offer-price">
            <span>Vanaf</span>
            <strong>€1.995</strong>
            <small>per verblijf</small>
          </div>
          <a className="button" href="boeken.html">
            Bekijk beschikbare weken
          </a>
        </div>
      </section>
    </main>
  );
}
