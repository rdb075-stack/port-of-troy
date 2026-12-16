import { useState, useEffect } from "react";
import { api } from "./api";
export const resorts = ["azure", "alpine", "dune", "forest"];
export const standaard = {
  azure: "available",
  alpine: "limited",
  dune: "available",
  forest: "full",
};
export const labels = {
  available: "Beschikbaar",
  limited: "Beperkt beschikbaar",
  full: "Volgeboekt",
};
export const kleuren = { available: "green", limited: "amber", full: "red" };

export function useStatussen() {
  const [status, setStatus] = useState(standaard);
  useEffect(() => {
    let actief = true;
    async function laad() {
      try {
        const waarden = await api("status");
        if (actief) setStatus(waarden);
      } catch {
        /* De server controleert de status ook bij het boeken. */
      }
    }
    laad();
    const timer = setInterval(laad, 2000);
    return () => {
      actief = false;
      clearInterval(timer);
    };
  }, []);
  return [status, setStatus];
}
