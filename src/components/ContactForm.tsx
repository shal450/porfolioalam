"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useT } from "../lib/i18n";
import { contactMessages } from "../lib/messages/contact";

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
  const t = useT(contactMessages);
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
            <h2>{t("contactForm.headTitle")}</h2>
            <p>{t("contactForm.headNote")}</p>
          </div>
        </div>
      )}
      <label>{t("contactForm.name")}<input name="name" type="text" required placeholder={t("contactForm.namePlaceholder")} /></label>
      <label>{t("contactForm.subject")}<input name="subject" type="text" required placeholder={t("contactForm.subjectPlaceholder")} /></label>
      <label>{t("contactForm.message")}<textarea name="message" required rows={5} placeholder={t("contactForm.messagePlaceholder")} /></label>
      <button className="button button-primary" type="submit">{t("contactForm.submit")} <ArrowIcon /></button>
      {sent && <p className="form-status" role="status">{t("contactForm.sent")}</p>}
    </form>
  );
}
