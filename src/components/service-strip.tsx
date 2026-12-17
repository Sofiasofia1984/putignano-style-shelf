import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = ["Taglio & Styling", "Colore & Balayage", "Trattamenti", "Acconciature matrimoniali", "Barbershop"];

export function ServiceStrip() {
  const [playing, setPlaying] = useState(false);
  useEffect(() => { setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);
  return <div className="service-strip">
    <div className={`service-marquee ${playing ? "is-playing" : "is-paused"}`} aria-label="I nostri servizi">
      {[false, true].map(duplicate => <div key={String(duplicate)} className="service-marquee-track" aria-hidden={duplicate || undefined}>
        {services.map(service => <span className="service-marquee-item" key={service}>{service}<span aria-hidden="true">✦</span></span>)}
      </div>)}
    </div>
    <Button variant="ghost" size="icon" aria-label={playing ? "Ferma la fascia dei servizi" : "Avvia la fascia dei servizi"} onClick={() => setPlaying(value => !value)}>{playing ? <Pause /> : <Play />}</Button>
  </div>;
}