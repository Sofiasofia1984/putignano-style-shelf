import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WorkGallery } from "@/components/work-gallery";
import { SalonVideo } from "@/components/salon-video";
import { ServiceStrip } from "@/components/service-strip";
import { OpeningHours } from "@/components/opening-hours";
import { SocialLinks } from "@/components/social-links";
import { looks, barbershop, films } from "@/lib/gallery";
import { salon, whatsappUrl } from "@/lib/salon";
import { hairSalonSchema, pageHead } from "@/lib/seo";
import hero from "@/assets/hero.jpg.asset.json";
import team from "@/assets/team-editorial.webp.asset.json";
import products from "@/assets/product-linea1.webp.asset.json";
import barberAppLogo from "@/assets/barberapp-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => pageHead({ path: "/", title: "Parrucchiere e Barbiere a Putignano | Hairshow Parrucchieri", description: "Hairshow Parrucchieri in Via Noci 113, Putignano: taglio, colore, acconciature e barbershop. Scopri il salone e prenota su WhatsApp.", image: hero.url, schemas: [hairSalonSchema(hero.url)] }),
  component: Index,
});

const homeLooks = looks.filter(item => ["Un colore che ti racconta", "Biondo in movimento", "Rame, pura luce", "Il giorno più bello", "Taglio d'autore", "Ricci allo specchio"].includes(item.title));

function Index() {
  return <>
    <SiteHeader />
    <main id="main-content">
      <section className="hero home-hero">
        <img className="hero-photo" src={hero.url} alt="Taglio bob biondo con onde morbide realizzato da Hairshow" fetchPriority="high" width="1200" height="1600" />
        <div className="hero-content container-shell">
          <div className="reveal">
            <div className="location-line"><span className="location-dot" /> PUTIGNANO, PUGLIA</div>
            <h1>Hairshow.<span className="sr-only"> Parrucchieri, parrucchiere e barbiere a Putignano</span></h1>
            <p className="hero-subtitle">Parrucchiere e barbiere a Putignano</p>
            <p className="hero-description">Taglio, colore e acconciature.<br />Ci trovi in Via Noci 113.</p>
            <div className="hero-actions">
              <Button asChild variant="inverse"><a href={`tel:${salon.phone}`} aria-label={`Chiama il salone al ${salon.phoneLabel}`}><Phone size={16} />{salon.phoneLabel}</a></Button>
              <Button asChild variant="glass"><a href={whatsappUrl("Ciao Hairshow! Vorrei prenotare un appuntamento.")} target="_blank" rel="noopener noreferrer"><MessageCircle /> WhatsApp</a></Button>
            </div>
            <SocialLinks />
          </div>
          <div className="hero-footer"><span>HAIRSHOW PARRUCCHIERI · VIA NOCI 113</span><Link to="/servizi">I NOSTRI SERVIZI <ArrowUpRight size={14} /></Link></div>
        </div>
      </section>
      <ServiceStrip />
      <section id="salone" className="home-team about-band">
        <div className="container-shell home-team-layout">
          <img src={team.url} alt="Il team Hairshow insieme in salone" loading="lazy" />
          <div><span className="eyebrow">Piacere, Hairshow</span><h2>Il salone, le persone.</h2><p>Siamo il team Hairshow. Ti accogliamo a Putignano, in Via Noci 113, dal martedì al sabato su appuntamento.</p><p>Prima di iniziare parliamo del taglio, del colore e di come porti i capelli ogni giorno. Poi scegliamo insieme il servizio e lo styling.</p><Button asChild variant="link" className="p-0"><Link to="/servizi">Tutti i servizi <ArrowUpRight /></Link></Button></div>
        </div>
      </section>
      <section className="section container-shell" aria-labelledby="home-looks-title">
        <div className="section-heading"><div><span className="eyebrow">Firmato Hairshow</span><h2 id="home-looks-title">Ogni look, una storia.</h2></div><Button asChild variant="link"><Link to="/lavori">Tutti i lavori <ArrowUpRight /></Link></Button></div>
        <WorkGallery items={homeLooks} />
      </section>
      <section className="section container-shell" aria-labelledby="home-video-title">
        <div className="section-heading"><div><span className="eyebrow">In movimento</span><h2 id="home-video-title">I lavori, in movimento.</h2></div></div>
        <div className="video-grid">{films.map(film => <SalonVideo key={film.url} {...film} />)}</div>
      </section>
      <section id="barbershop" className="section barbershop-band" aria-labelledby="home-barber-title">
        <div className="container-shell">
          <div className="section-heading"><div><span className="eyebrow">Barbershop · Putignano</span><h2 id="home-barber-title">Tagli uomo.<br />Sfumature e dettagli.</h2></div><p>Dal fade platino alle rasature grafiche: una selezione dei lavori del nostro barbershop, qui in salone.</p></div>
          <WorkGallery items={barbershop} />
          <div className="home-barber-booking"><div><h3>Il tuo prossimo appuntamento.</h3><p>Con BarberApp puoi prenotare il tuo taglio — solo per uomini, per adesso.</p></div><a className="barberapp-link" href="https://www.softwareline.cloud/qr/BarberApp.php" target="_blank" rel="noopener noreferrer" aria-label="Apri BarberApp per prenotare"><img src={barberAppLogo.url} alt="BarberApp Pro" width="220" height="45" loading="lazy" /></a></div>
        </div>
      </section>
      <section className="section about-band"><div className="container-shell about-layout"><img className="about-photo" src={products.url} alt="La linea Hair Show Professional disponibile in salone" loading="lazy" /><div className="about-copy"><span className="eyebrow">La cura continua</span><h2>Hair Show Professional.</h2><p>Pomate, cere e polvere volumizzante della nostra linea. Chiedici quale usare e come applicarla: tutti i prodotti si ritirano in salone.</p><Button asChild variant="editorial"><Link to="/prodotti">Scopri i prodotti <ArrowUpRight /></Link></Button></div></div></section>
      <section className="home-contact contact-band"><div className="container-shell contact-layout"><div><span className="eyebrow">Ti aspettiamo</span><h2>Ci vediamo in salone.</h2><p>{salon.address}<br /><a href={`mailto:${salon.email}`}>{salon.email}</a></p><OpeningHours /></div><Button asChild variant="inverse"><Link to="/contatti">Contatti e mappa <ArrowUpRight /></Link></Button></div></section>
    </main>
    <SiteFooter />
  </>;
}
