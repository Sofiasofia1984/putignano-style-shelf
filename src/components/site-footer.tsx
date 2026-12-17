import { Link } from "@tanstack/react-router";
import { SocialLinks } from "@/components/social-links";
import { company, salon } from "@/lib/salon";
import { resetConsent } from "@/lib/consent";

export function SiteFooter() {
  return (
    <footer className="site-footer container-shell">
      <Link to="/" className="footer-brand">Hairshow.</Link>
      <span>
        © {new Date().getFullYear()} Hairshow Parrucchieri · <a href={salon.mapsUrl} target="_blank" rel="noopener noreferrer">{salon.address}</a> · <a href={`tel:${salon.phone}`}>{salon.phoneLabel}</a> · <a href={`mailto:${salon.email}`}>{salon.email}</a>
        <br />{company.name} · {company.form} · P. IVA {company.vat}
        <br /><Link to="/privacy">Privacy e cookie</Link> · <Link to="/condizioni">Condizioni di vendita</Link> · <button type="button" className="footer-link-button" onClick={resetConsent}>Preferenze cookie</button>
      </span>
      <SocialLinks compact />
    </footer>
  );
}
