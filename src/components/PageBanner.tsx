import Link from "next/link";

export default function PageBanner({ title }: { title: string }) {
  return (
    <section className="page-banner">
      <div className="page-banner-content">
        <nav className="page-breadcrumb" aria-label="Fil d’Ariane">
          <ol>
            <li><Link href="/">Accueil</Link></li>
            <li aria-hidden="true">›</li>
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        <h1>{title}</h1>
      </div>
    </section>
  );
}
