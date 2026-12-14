"use client";

import { useT } from "../lib/i18n";
import { siteMessages } from "../lib/messages/site";

export type SocialProfile = {
  name: "LinkedIn" | "Facebook" | "WhatsApp";
  detailKey: string;
  href: string;
};

const socialProfiles: SocialProfile[] = [
  {
    name: "LinkedIn",
    detailKey: "social.linkedin",
    href: "https://www.linkedin.com/in/shalom-alama-8607992a2/",
  },
  {
    name: "Facebook",
    detailKey: "social.facebook",
    href: "https://web.facebook.com/profile.php?id=61595224898764&locale=fr_FR",
  },
  {
    name: "WhatsApp",
    detailKey: "social.whatsapp",
    href: "https://wa.me/237659506244",
  },
];

const whatsappDetail = "+237 659 506 244";

function SocialBrandIcon({ name }: { name: SocialProfile["name"] }) {
  if (name === "LinkedIn") {
    return (
      <svg aria-hidden="true" className="social-brand-icon social-brand-linkedin" viewBox="0 0 24 24">
        <rect width="24" height="24" rx="5" fill="#0A66C2" />
        <path
          d="M5.2 9.2h3v9.5h-3zm1.5-4.5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5m3.3 4.5h2.9v1.3h.1c.4-.8 1.4-1.7 2.9-1.7 3.1 0 3.7 2 3.7 4.6v5.3h-3v-4.7c0-1.1 0-2.6-1.6-2.6s-1.9 1.2-1.9 2.5v4.8h-3z"
          fill="white"
        />
      </svg>
    );
  }

  if (name === "Facebook") {
    return (
      <svg aria-hidden="true" className="social-brand-icon social-brand-facebook" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="12" fill="#1877F2" />
        <path
          d="M13.6 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.4V13h2.8v8z"
          fill="white"
        />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" className="social-brand-icon social-brand-whatsapp" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="12" fill="#25D366" />
      <path
        d="M7.1 18.1 8 15.5a6.1 6.1 0 1 1 2.1 2l-3 .6Z"
        fill="none"
        stroke="white"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9.6 8.5c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4s-.9.9-.9 2.1 1 2.4 1.1 2.6c.2.2 1.9 3 4.6 4.1 2.3.9 2.8.7 3.3.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.3l-1.8-.9c-.2-.1-.4-.1-.5.2l-.8 1c-.1.2-.3.2-.6.1a7 7 0 0 1-2.1-1.3 8 8 0 0 1-1.5-1.8c-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.8-1.9Z"
        fill="white"
      />
    </svg>
  );
}

export default function SocialLinks({ className = "" }: { className?: string }) {
  const t = useT(siteMessages);

  return (
    <nav aria-label={t("social.label")} className={`social-links ${className}`.trim()}>
      {socialProfiles.map((profile) => {
        const detail = profile.name === "WhatsApp" ? whatsappDetail : t(profile.detailKey);

        return (
          <a
            aria-label={`${profile.name} — ${detail}`}
            className="social-link"
            href={profile.href}
            key={profile.name}
            rel="noopener noreferrer"
            target="_blank"
          >
            <SocialBrandIcon name={profile.name} />
            <span className="social-link-name">{profile.name}</span>
            <span className="social-link-detail">{detail}</span>
            <svg aria-hidden="true" className="social-external-icon" viewBox="0 0 24 24">
              <path
                d="M14 4h6v6m-1-5-9 9M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        );
      })}
    </nav>
  );
}
