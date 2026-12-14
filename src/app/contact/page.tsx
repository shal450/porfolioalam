import Link from "next/link";
import ContactForm from "../../components/ContactForm";
import SocialLinks from "../../components/SocialLinks";
import SubpageHero from "../../components/SubpageHero";

export default function ContactPage() {
  return (
    <main className="portfolio-page">
      <SubpageHero label="Contact" />

      <section className="contact section contact-route">
        <div className="container contact-grid">
          <div className="contact-copy">
            <p className="section-kicker">Échangeons</p>
            <h1>Parlons de<br /><span>votre projet.</span></h1>
            <p>
              Une question, une collaboration ou une opportunité ? Décrivez
              votre besoin à l’aide du formulaire.
            </p>
            <div className="contact-brief">
              <h2>Pour préparer votre message</h2>
              <ul>
                <li>Le besoin ou le problème à résoudre</li>
                <li>Le résultat que vous souhaitez obtenir</li>
                <li>Les détails utiles sur votre projet</li>
              </ul>
            </div>
            <div className="contact-socials">
              <h2>Retrouvez-moi aussi sur</h2>
              <SocialLinks className="social-links-contact" />
            </div>
            <p className="contact-demo-note">
              Formulaire de démonstration : aucun message n’est envoyé pour le moment.
            </p>
            <Link className="contact-back-link" href="/">Retour à l’accueil</Link>
          </div>
          <ContactForm showHeader />
        </div>
      </section>
    </main>
  );
}
