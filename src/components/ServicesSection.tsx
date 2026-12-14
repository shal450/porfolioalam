import Image from "next/image";
import { readProjectsForRender } from "../lib/projects-store";
import type { Service } from "../lib/design-projects";

const WHATSAPP_NUMBER = "237659506244";

function whatsappLink(service: Service) {
  const details = service.price ? ` (${service.price})` : "";
  const message = `Bonjour, je suis intéressé(e) par votre service « ${service.title} »${details}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export default async function ServicesSection() {
  const projects = await readProjectsForRender();
  const services = projects.services;

  if (!services.length) return null;

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-head">
          <div>
            <p className="section-kicker">Ce que je propose</p>
            <h2>Mes services</h2>
          </div>
          <p className="services-note">
            Cliquez sur un service pour me contacter directement sur WhatsApp.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <a
              className="service-card"
              href={whatsappLink(service)}
              key={service.id}
              rel="noreferrer"
              target="_blank"
            >
              <div className="service-card-media">
                {service.image ? (
                  <Image
                    alt={service.title}
                    fill
                    sizes="(max-width: 760px) 100vw, 33vw"
                    src={service.image}
                  />
                ) : (
                  <div className="service-card-placeholder" aria-hidden="true">
                    <span>{service.title}</span>
                  </div>
                )}
              </div>
              <div className="service-card-body">
                <strong>{service.title}</strong>
                {service.price ? <span className="service-card-price">{service.price}</span> : null}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
