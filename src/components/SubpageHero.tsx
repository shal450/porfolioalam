import Link from "next/link";

export default function SubpageHero({ label }: { label: string }) {
  return (
    <section className="subpage-hero">
      <div className="subpage-hero-content">
        <nav className="subpage-breadcrumb" aria-label="Fil d’Ariane">
          <ol>
            <li><Link href="/">Accueil</Link></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">{label}</li>
          </ol>
        </nav>
        <h1>{label}</h1>
      </div>
    </section>
  );
}
