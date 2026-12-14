"use client";

import { useState } from "react";
import { useT } from "../lib/i18n";
import { homeMessages } from "../lib/messages/home";

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  details: string;
  rating: number;
  avatar: 1 | 2 | 3;
};

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TestimonialAvatar({ name, variant }: { name: string; variant: 1 | 2 | 3 }) {
  const t = useT(homeMessages);

  return (
    <svg
      className={`testimonial-avatar testimonial-avatar-${variant}`}
      viewBox="0 0 96 96"
      role="img"
      aria-label={t("home.avatarAria", { name })}
    >
      <circle className="testimonial-avatar-background" cx="48" cy="48" r="48" />
      <path className="testimonial-avatar-body" d="M12 96c2-21 15-32 36-32s34 11 36 32" />
      <path className="testimonial-avatar-neck" d="M39 57h18v19H39z" />
      <ellipse className="testimonial-avatar-skin" cx="48" cy="42" rx="22" ry="27" />
      <path className="testimonial-avatar-hair" d="M25 42C21 19 34 9 49 9c18 0 27 13 22 35-5-5-8-12-9-18-8 9-21 13-37 13z" />
      <circle className="testimonial-avatar-eye" cx="40" cy="43" r="1.5" />
      <circle className="testimonial-avatar-eye" cx="56" cy="43" r="1.5" />
      <path className="testimonial-avatar-smile" d="M42 54c4 4 8 4 12 0" />
    </svg>
  );
}

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const t = useT(homeMessages);
  const [expanded, setExpanded] = useState(false);
  const detailsId = `testimonial-details-${testimonial.avatar}`;

  return (
    <article className="testimonial-card">
      <div className="testimonial-author">
        <TestimonialAvatar name={testimonial.name} variant={testimonial.avatar} />
        <div>
          <h3>{testimonial.name}</h3>
          <p>{testimonial.role}</p>
        </div>
      </div>
      <div
        className="testimonial-rating"
        role="img"
        aria-label={t("home.ratingAria", { rating: testimonial.rating })}
      >
        {Array.from({ length: 5 }, (_, index) => (
          <span className={index < testimonial.rating ? "is-filled" : ""} key={index}>
            ★
          </span>
        ))}
      </div>
      <blockquote>
        <p>« {testimonial.quote} »</p>
      </blockquote>
      <p className="testimonial-details" id={detailsId} hidden={!expanded}>
        {testimonial.details}
      </p>
      <button
        className="testimonial-read-more"
        type="button"
        aria-expanded={expanded}
        aria-controls={detailsId}
        onClick={() => setExpanded((current) => !current)}
      >
        {expanded ? t("home.readLess") : t("home.readMore")}
        <ArrowIcon />
      </button>
    </article>
  );
}
