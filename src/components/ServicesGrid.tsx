"use client";

import Image from "next/image";
import type { Service } from "../lib/design-projects";
import { useT } from "../lib/i18n";
import { servicesMessages } from "../lib/messages/services";

const WHATSAPP_NUMBER = "237659506244";

export default function ServicesGrid({ services }: { services: Service[] }) {
  const t = useT(servicesMessages);

  function whatsappLink(service: Service) {
    const details = service.price ? ` (${service.price})` : "";
    const message = t("services.whatsapp", { title: service.title, details });
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="services-head">
          <div>
            <p className="section-kicker">{t("services.kicker")}</p>
            <h2>{t("services.title")}</h2>
          </div>
          <p className="services-note">{t("services.note")}</p>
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
