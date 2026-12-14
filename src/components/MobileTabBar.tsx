"use client";

import Link from "next/link";
import { Suspense } from "react";
import { useT } from "../lib/i18n";
import { siteMessages } from "../lib/messages/site";
import ActiveNavLink from "./ActiveNavLink";

type TabIconName = "home" | "user" | "palette" | "app" | "globe" | "mail";

function TabIcon({ name }: { name: TabIconName }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: "tab-icon",
  };

  switch (name) {
    case "home":
      return (
        <svg {...common}>
          <path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4v-5H9v5H5a1 1 0 0 1-1-1z" />
        </svg>
      );
    case "user":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="3.4" />
          <path d="M5.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5" />
        </svg>
      );
    case "palette":
      return (
        <svg {...common}>
          <path d="M12 3a9 9 0 0 0 0 18c1.1 0 1.9-.8 1.9-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.1 0-1 .8-1.8 1.8-1.8h1.6A4.9 4.9 0 0 0 21 10.4C21 6.3 17 3 12 3z" />
          <circle cx="8.2" cy="10.4" r="1" fill="currentColor" stroke="none" />
          <circle cx="12" cy="7.8" r="1" fill="currentColor" stroke="none" />
          <circle cx="15.6" cy="10.4" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "app":
      return (
        <svg {...common}>
          <rect x="4" y="4" width="7" height="7" rx="1.6" />
          <rect x="13" y="4" width="7" height="7" rx="1.6" />
          <rect x="4" y="13" width="7" height="7" rx="1.6" />
          <rect x="13" y="13" width="7" height="7" rx="1.6" />
        </svg>
      );
    case "globe":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" />
          <path d="M4 12h16" />
          <path d="M12 4c2.4 2.6 2.4 13.4 0 16M12 4c-2.4 2.6-2.4 13.4 0 16" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
          <path d="m4.8 7.2 7.2 5.8 7.2-5.8" />
        </svg>
      );
  }
}

const tabItems: { key: string; href: string; icon: TabIconName }[] = [
  { key: "nav.home", href: "/", icon: "home" },
  { key: "nav.about", href: "/a-propos", icon: "user" },
  { key: "nav.design", href: "/design", icon: "palette" },
  { key: "nav.application", href: "/application", icon: "app" },
  { key: "nav.website", href: "/site-web", icon: "globe" },
  { key: "nav.contact", href: "/contact", icon: "mail" },
];

function TabContent({ icon, label }: { icon: TabIconName; label: string }) {
  return (
    <>
      <TabIcon name={icon} />
      <span>{label}</span>
    </>
  );
}

export default function MobileTabBar() {
  const t = useT(siteMessages);

  return (
    <nav className="mobile-tabbar" aria-label={t("nav.mobile")}>
      {tabItems.map((item) => (
        <Suspense
          key={item.href}
          fallback={
            <Link className="tab-item" href={item.href}>
              <TabContent icon={item.icon} label={t(item.key)} />
            </Link>
          }
        >
          <ActiveNavLink className="tab-item" href={item.href}>
            <TabContent icon={item.icon} label={t(item.key)} />
          </ActiveNavLink>
        </Suspense>
      ))}
    </nav>
  );
}
