"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../site-config";

const brand = "Tidewater Pest & Wildlife Control";
const ctaLabel = "Book a Free Inspection";
const links = [
  ["Services", "/services"], ["Blog", "/blog"], ["About", "/about"],
  ["Contact", "/contact"], ["Service Areas", "/service-areas"], ["FAQ", "/faq"],
] as const;
const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]";

type HeaderProps = { theme?: string; variant?: string; className?: string };

export default function SiteHeader({ className = "" }: HeaderProps = {}) {
  const pathname = usePathname();
  const drawer = useRef<HTMLDialogElement>(null);

  const menuLinks = (mobile = false) => links.map(([label, href]) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
      onClick={mobile ? () => drawer.current?.close() : undefined}
      className={`${focus} whitespace-nowrap rounded-sm hover:underline underline-offset-4 ${mobile ? "block py-3" : "py-2"} ${pathname === href ? "font-semibold underline" : ""}`}>
      {label}
    </Link>
  ));

  return (
    <header className={`sticky top-0 z-50 isolate [transform:translateZ(0)] border-b border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] [font-family:var(--font-body)] ${className}`}>
      <div className="mx-auto flex min-h-20 max-w-[1440px] items-center justify-between gap-4 px-6 lg:px-10">
        <Link href="/" aria-label={brand} data-track-label="logo" className={`shrink-0 rounded-sm ${focus}`}>
          <img src={siteConfig.header.logoImageSrc || "/assets/brand/logo.png"} alt={brand} loading="eager" decoding="sync" className="h-11 sm:h-14 w-auto max-w-[240px] sm:max-w-[320px] object-contain" />
          <span className="sr-only">{brand}</span>
        </Link>
        <nav aria-label="Primary" className="hidden min-w-0 flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-sm lg:flex">
          {menuLinks()}
        </nav>
        <div className="flex shrink-0 items-center gap-3">
          <button type="button" data-track-label="header_book_inspection" className={`hidden min-h-11 shrink-0 whitespace-nowrap rounded-full bg-[var(--primary)] px-5 text-sm font-semibold text-[var(--primary-foreground)] hover:brightness-95 sm:inline-flex sm:items-center ${focus}`}
            onClick={() => window.dispatchEvent(new CustomEvent("wlr:open-quote", { detail: { mode: "book", ctaLabel } }))}>
            {ctaLabel}
          </button>
          <button type="button" aria-label="Open navigation" aria-haspopup="dialog" aria-controls="site-menu" onClick={() => drawer.current?.showModal()} className={`grid size-11 place-items-center rounded-md lg:hidden ${focus}`}>
            <Menu aria-hidden="true" />
          </button>
        </div>
      </div>
      <dialog id="site-menu" ref={drawer} aria-labelledby="site-menu-title" className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(100vw,22rem)] max-w-none bg-[var(--color-background)] p-6 text-[var(--color-foreground)] backdrop:bg-[var(--color-foreground)]/50">
        <div className="mb-4 flex items-center justify-between gap-4 border-b border-[var(--color-border)] pb-3">
          <p id="site-menu-title" className="font-semibold">Menu</p>
          <button type="button" aria-label="Close navigation" onClick={() => drawer.current?.close()} className={`grid size-11 place-items-center rounded-md ${focus}`}><X aria-hidden="true" /></button>
        </div>
        <nav aria-label="Primary mobile">{menuLinks(true)}</nav>
      </dialog>
    </header>
  );
}
