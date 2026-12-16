// De aankomstmaand bepaalt de toeslag voor de hele boeking.
export function berekenPrijs(weekprijs, weken, aankomst) {
  const maand = aankomst.getMonth() + 1;
  let factor = 1;
  if (maand === 7 || maand === 8) factor = 1.35;
  if (maand === 4 || maand === 5 || maand === 12) factor = 1.18;
  return Math.round(weekprijs * weken * factor);
}

export function isAlGeboekt(boekingen, resort, verblijf, start, einde) {
  for (const boeking of boekingen) {
    if (boeking.resort !== resort || boeking.accommodation !== verblijf)
      continue;
    // Aankomen op de vertrekdag van de vorige gast mag.
    if (start < new Date(boeking.end) && einde > new Date(boeking.start))
      return true;
  }
  return false;
}
