"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function ActiveNavLink({
  href,
  className,
  onActivate,
  children,
}: {
  href: string;
  className?: string;
  onActivate?: () => void;
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      className={className}
      aria-current={pathname === href ? "page" : undefined}
      onClick={onActivate}
    >
      {children}
    </Link>
  );
}
