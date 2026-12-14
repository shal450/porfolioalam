"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useT } from "../lib/i18n";
import { siteMessages } from "../lib/messages/site";

const MIN_VISIBLE_MS = 900;
const MAX_VISIBLE_MS = 6000;

export default function PageTransition() {
  const pathname = usePathname();
  const t = useT(siteMessages);
  const [active, setActive] = useState(false);
  const startedAt = useRef(0);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;

      startedAt.current = Date.now();
      setActive(true);
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  useEffect(() => {
    if (!active) return;

    const remaining = Math.max(0, MIN_VISIBLE_MS - (Date.now() - startedAt.current));
    const hide = window.setTimeout(() => setActive(false), remaining);
    const safety = window.setTimeout(() => setActive(false), MAX_VISIBLE_MS);

    return () => {
      window.clearTimeout(hide);
      window.clearTimeout(safety);
    };
  }, [active, pathname]);

  return (
    <div className={`page-transition${active ? " is-active" : ""}`} aria-hidden={!active}>
      <div className="page-transition-inner">
        <span className="page-transition-orbit">
          <span className="page-transition-halo" />
          <span className="page-transition-ring" />
          <span className="page-transition-mark">
            <Image src="/1796220736321.png" alt="" width={96} height={96} sizes="96px" />
          </span>
        </span>
        <p className="page-transition-label">{t("transition.loading")}</p>
        <span className="page-transition-bar" />
      </div>
    </div>
  );
}
