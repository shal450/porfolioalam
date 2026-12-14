"use client";

import { useState } from "react";
import type { FormEvent } from "react";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23">
      <rect x="3" y="5" width="18" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="1.7" />
      <path d="m4.6 7.3 7.4 5.4 7.4-5.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ContactForm({ showHeader = false }: { showHeader?: boolean }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      {showHeader && (
        <div className="contact-form-head">
          <span className="contact-form-badge">
            <MailIcon />
          </span>
          <div className="contact-form-heading">
            <h2>Envoyer un message</h2>
            <p>Je réponds généralement sous 24 à 48 h.</p>
          </div>
        </div>
      )}
      <label>Nom<input name="name" type="text" required placeholder="Votre nom" /></label>
      <label>Objet<input name="subject" type="text" required placeholder="Sujet de votre message" /></label>
      <label>Message<textarea name="message" required rows={5} placeholder="Votre message" /></label>
      <button className="button button-primary" type="submit">Envoyer le message <ArrowIcon /></button>
      {sent && <p className="form-status" role="status">Merci. Ce formulaire est une démonstration et aucun message n&apos;a été transmis.</p>}
    </form>
  );
}
