import { openingHours } from "@/lib/salon";

export function OpeningHours() {
  return <div className="opening-hours" aria-label="Orari di apertura">
    {openingHours.map(({ days, times }) => <p className="opening-hours-row" key={days}><span>{days}</span><span>{times}</span></p>)}
  </div>;
}
