import Link from "next/link";
import ProfileMark from "./ProfileMark";
import SocialLinks from "./SocialLinks";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-about">
            <Link className="brand footer-brand" href="/">
              <ProfileMark />
              <span className="brand-name">ALAMA BALLONDONA<br /><strong>SHALOM</strong></span>
            </Link>
            <p>
              Ingénieur de travaux informatiques en génie logiciel, je crée
              des expériences numériques utiles, soignées et accessibles.
            </p>
          </div>

          <nav className="footer-column" aria-label="Explorer le portfolio">
            <h2>Explorer</h2>
            <Link href="/a-propos">À propos</Link>
            <Link href="/design">Design</Link>
            <Link href="/application">Application</Link>
            <Link href="/site-web">Site web</Link>
          </nav>

          <div className="footer-column">
            <h2>Contact</h2>
            <p>Pour une collaboration ou une opportunité, écrivez-moi via le formulaire.</p>
            <Link className="footer-contact-link" href="/contact">Accéder au formulaire <ArrowIcon /></Link>
            <small>Formulaire de démonstration, non connecté.</small>
          </div>

          <div className="footer-column footer-socials">
            <h2>Mes réseaux</h2>
            <SocialLinks className="social-links-footer" />
          </div>

          <div className="footer-column footer-legal">
            <h2>Informations</h2>
            <p>Les liens partagés ici ouvrent mes profils publics. Ce portfolio ne conserve aucune donnée.</p>
            <Link href="/contact">Me contacter</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 ALAMA BALLONDONA SHALOM. Tous droits réservés.</p>
          <Link href="/">Retour à l’accueil <span aria-hidden="true">↑</span></Link>
        </div>
      </div>
    </footer>
  );
}
