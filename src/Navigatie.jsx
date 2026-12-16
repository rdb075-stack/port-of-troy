import { useState, useEffect } from "react";
export default function Navigatie({ tekst, wisselTaal }) {
  const [open, setOpen] = useState(false);
  const [scroll, setScroll] = useState(false);
  useEffect(() => {
    function bijScrollen() {
      setScroll(window.scrollY > 40);
    }
    window.addEventListener("scroll", bijScrollen);
    return () => window.removeEventListener("scroll", bijScrollen);
  }, []);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
  }, [open]);
  return (
    <>
      <a className="skip-link" href="#main">
        Ga naar de inhoud
      </a>

      <header
        className={scroll ? "site-header scrolled" : "site-header"}
        id="top"
      >
        <a className="brand" href="index.html" aria-label="Port of Troy home">
          <img
            className="brand-logo"
            src="assets/port-of-troy-logo.png"
            alt=""
          />
          <span>
            <strong>Port of Troy</strong>
            <small>Luxury holiday experience</small>
          </span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          aria-controls="main-nav"
        >
          Menu
        </button>

        <nav
          className={open ? "main-nav open" : "main-nav"}
          onClick={() => setOpen(false)}
          id="main-nav"
          aria-label="Hoofdnavigatie"
        >
          <a href="resorts.html">{tekst.navResorts}</a>
          <a href="faciliteiten.html">{tekst.navFacilities}</a>
          <a href="aanbiedingen.html">{tekst.navOffers}</a>
          <a href="over.html">{tekst.navAbout}</a>
          <a href="contact.html">{tekst.navContact}</a>
        </nav>

        <div className="header-actions">
          <button
            className="language-button"
            onClick={wisselTaal}
            type="button"
            aria-label="Switch language"
          >
            NL / EN
          </button>
          <a className="button button-small" href="boeken.html">
            {tekst.bookNow}
          </a>
        </div>
      </header>
    </>
  );
}
export function Voettekst() {
  return (
    <footer className="site-footer">
      <div className="brand footer-brand">
        <img className="brand-logo" src="assets/port-of-troy-logo.png" alt="" />
        <span>
          <strong>Port of Troy</strong>
          <small>Luxury holiday experience</small>
        </span>
      </div>
      <div>
        <strong>Ontdek</strong>
        <a href="resorts.html">Resorts</a>
        <a href="faciliteiten.html">Faciliteiten</a>
        <a href="aanbiedingen.html">Aanbiedingen</a>
      </div>
      <div>
        <strong>Service</strong>
        <a href="boeken.html">Reserveren</a>
        <a href="contact.html">Contact</a>
        <a href="admin.html">Beheer</a>
      </div>
      <div>
        <strong>Privacy</strong>
        <p>
          Dit schoolproject bewaart reserveringen op de server. Gebruik alleen
          testgegevens.
        </p>
      </div>
      <p className="footer-bottom">© 2026 Port of Troy · Conceptwebsite</p>
    </footer>
  );
}
