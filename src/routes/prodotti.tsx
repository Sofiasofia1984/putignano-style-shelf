import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, MapPin, ShoppingBag, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SocialLinks } from "@/components/social-links";
import { SalonMap } from "@/components/salon-map";
import { SiteFooter } from "@/components/site-footer";
import { ProductDialog } from "@/components/product-dialog";
import { products } from "@/lib/products";
import { salon, productWhatsappUrl } from "@/lib/salon";
import { SiteHeader } from "@/components/site-header";
import { OpeningHours } from "@/components/opening-hours";
import lineup from "@/assets/product-linea1.webp.asset.json";
import team from "@/assets/team-editorial.webp.asset.json";

export const Route = createFileRoute("/prodotti")({
  head: () => ({ meta: [
    { title: "Prodotti per capelli a Putignano | Hairshow Parrucchieri" },
    { name: "description", content: "Clay Pomade, Pomade Strong, Dust Wax e Fiber Wax Hair Show Professional. Prenota su WhatsApp e ritira in Via Noci 113 a Putignano." },
    { property: "og:title", content: "Prodotti Hairshow — Ritiro in salone" },
    { property: "og:description", content: "La cura dei tuoi capelli continua a casa. Scopri i prodotti del salone Hairshow a Putignano." },
    { property: "og:type", content: "website" },
    { property: "og:image", content: "https://putignano-style-shelf.lovable.app/hairshow-products-social.jpg" },
    { name: "twitter:image", content: "https://putignano-style-shelf.lovable.app/hairshow-products-social.jpg" },
    { name: "twitter:card", content: "summary_large_image" },
    { property: "og:url", content: "https://putignano-style-shelf.lovable.app/prodotti" },
  ],
  links: [{ rel: "canonical", href: "https://putignano-style-shelf.lovable.app/prodotti" }] }),
  component: Products,
});

function Products() {
  const [selected, setSelected] = useState<(typeof products)[number] | null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  return <>
    <SiteHeader />
    <main id="main-content">
      <section className="products-intro products-cover">
        <img src={lineup.url} alt="La linea Hair Show Professional: pomate, cere e polvere per lo styling" fetchPriority="high" />
        <div className="container-shell products-cover-copy"><span className="eyebrow">Hair Show Professional</span>
        <h1>Prodotti Hairshow.</h1>
        <p>Pomate, cere e polvere volumizzante. Chiedi un consiglio al salone.</p>
        <div className="pickup-label"><ShoppingBag size={15} /> Solo ritiro in salone · Putignano</div></div>
      </section>
      <section id="personale" className="section about-band"><div className="container-shell about-layout"><img src={team.url} alt="Il team Hairshow insieme in salone" className="about-photo" loading="lazy" /><div className="about-copy"><span className="eyebrow">Piacere, Hairshow</span><h2>Il team Hairshow.</h2><p>In salone ti aiutiamo a scegliere tra pomate, cere e polvere volumizzante, in base al risultato che cerchi.</p><p>Ti mostriamo come applicarle. Puoi chiedere informazioni su WhatsApp e ritirare i prodotti in Via Noci 113.</p><p className="signature">IL TEAM HAIRSHOW — PUTIGNANO</p><p>{salon.address}<br /><a href={`mailto:${salon.email}`}>{salon.email}</a></p><OpeningHours /><Button asChild variant="link" className="p-0 mt-4"><a href={salon.mapsUrl} target="_blank" rel="noopener noreferrer"><MapPin /> Trova il salone <ArrowUpRight /></a></Button></div></div></section>
      <section className="products-catalog container-shell" aria-label="Catalogo prodotti">
        <div className="section-heading"><h2>I nostri prodotti</h2><span className="eyebrow">Nessuna spedizione</span></div>
        <div className="product-grid">{products.map(product => <article className="product-item" key={product.id}>
          <Button variant="ghost" className="product-image-button" aria-label={`Dettagli ${product.name}`} onClick={() => { setSelected(product); setImageIndex(0); }}><img src={product.images[0]} alt={`${product.name} Hair Show Professional`} loading="lazy" /></Button>
          <div className="product-tags">{product.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          <h3>{product.name}</h3><p>{product.description}</p><span className="product-price">Prezzo in salone</span>
          <div className="product-actions"><Button asChild variant="editorial"><a href={productWhatsappUrl(product.name)} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> WhatsApp</a></Button></div>
        </article>)}</div>
        <div className="pickup-note"><MessageCircle size={19} /><div><h3>Prenotazione e ritiro</h3><p>Invia la tua richiesta su WhatsApp: il salone confermerà prezzi, disponibilità e ritiro. Ritira in Via Noci 113, Putignano. Nessuna spedizione. <Link to="/condizioni">Condizioni di vendita</Link>.</p></div></div>
      </section>
      <div className="container-shell"><SalonMap className="contact-map" /></div>
    </main>
    <SiteFooter />
    <ProductDialog open={selected !== null} onClose={() => setSelected(null)}>{selected && <><img className="product-detail-photo" src={selected.images[imageIndex]} alt={selected.name} /><div>{selected.images.length > 1 && <div className="product-thumbnails">{selected.images.map((url, index) => <Button variant="outline" key={url} aria-label={`Foto ${index + 1} di ${selected.name}`} aria-pressed={imageIndex === index} onClick={() => setImageIndex(index)}><img src={url} alt="" /></Button>)}</div>}<h2 id="product-dialog-title">{selected.name}</h2><p id="product-dialog-description" className="product-detail-description">{selected.description}</p><p className="product-price">Prezzo in salone · Solo ritiro</p><Button asChild variant="editorial"><a href={productWhatsappUrl(selected.name)} target="_blank" rel="noopener noreferrer"><MessageCircle /> Scrivici su WhatsApp</a></Button></div></>}</ProductDialog>
  </>;
}