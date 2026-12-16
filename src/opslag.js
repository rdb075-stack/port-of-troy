// Alle pagina's gebruiken dezelfde namen voor gegevens in deze browser.
export const opslag = {
  boekingen: "portOfTroyBookings",
  berichten: "portOfTroyContacts",
  favorieten: "portOfTroyFavorites",
  statussen: "portOfTroyStatuses",
};

// De browser bewaart alleen tekst. JSON zet die tekst terug om in gegevens.
export function leesGegevens(naam, standaardwaarde) {
  try {
    const tekst = localStorage.getItem(naam);
    if (tekst) return JSON.parse(tekst) ?? standaardwaarde;
  } catch {
    // Bij onleesbare gegevens beginnen we met de standaardwaarde.
  }
  return standaardwaarde;
}

export function bewaarGegevens(naam, gegevens) {
  localStorage.setItem(naam, JSON.stringify(gegevens));
}

export function maakNummer() {
  if (crypto.randomUUID) return crypto.randomUUID();
  return String(Date.now());
}
