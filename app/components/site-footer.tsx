import Link from "next/link";
import { siteConfig } from "../../site-config";

const areas = ["Charleston, SC", "Mount Pleasant, SC", "Summerville, SC", "James Island, SC"];
const linkClass = "rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]";

export default function SiteFooter({ className = "" }: { className?: string; theme?: string; variant?: string } = {}) {
  const { contact, tagline } = siteConfig.footer;
  const configuredAreas = contact?.serviceAreas;
  const verifiedAreas = areas.map((area) => Array.isArray(configuredAreas) ? configuredAreas.find((entry) => entry === area) ?? area : area);
  const columns = [
    { title: "Services", links: [{ label: "All Services", href: "/services" }, { label: "FAQ", href: "/faq" }] },
    { title: "Service Areas", links: [{ label: "All Service Areas", href: "/service-areas" }, ...verifiedAreas.map((label) => {
      const slug = label.split(",")[0].toLowerCase().replace(/ /g, "-");
      return { label, href: `/contact?area=${slug}`, slug };
    })] },
    { title: "Company", links: [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Blog", href: "/blog" }, { label: "Contact", href: "/contact" }] },
  ];

  return (
    <footer className={`border-t border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-foreground)] ${className}`}>
      <div className="mx-auto grid max-w-screen-2xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-[minmax(240px,1fr)_minmax(0,2fr)] lg:gap-12 lg:px-12">
        <div>
          <Link href="/" data-track-label="logo" aria-label="Tidewater Pest & Wildlife Control" className={`inline-flex ${linkClass}`}>
            <img src="/assets/brand/logo.png" alt="Tidewater Pest & Wildlife Control" loading="eager" decoding="sync" className="h-11 sm:h-14 w-auto max-w-[240px] sm:max-w-[320px] object-contain" />
            <span className="sr-only">Tidewater Pest &amp; Wildlife Control</span>
          </Link>
          <div className="text-[color:color-mix(in_srgb,var(--color-foreground)_82%,var(--color-surface))]">
            {tagline ? <p className="mt-4 max-w-xs text-sm leading-relaxed">{tagline}</p> : null}
          </div>
          {contact?.phone || contact?.email || contact?.address || contact?.hours ? (
            <address className="mt-4 grid gap-1 break-words text-sm not-italic leading-relaxed">
              {contact?.phone ? <div><a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} data-track-label="phone_call" className={linkClass}>{contact.phone}</a></div> : null}
              {contact?.email ? <div><a href={`mailto:${contact.email}`} className={linkClass}>{contact.email}</a></div> : null}
              {contact?.address ? <p className="whitespace-pre-line">{contact.address}</p> : null}
              {contact?.hours ? <p className="whitespace-pre-line">{contact.hours}</p> : null}
            </address>
          ) : null}
        </div>
        <nav aria-label="Footer" className="grid grid-cols-1 gap-8 md:grid-cols-[repeat(3,minmax(max-content,1fr))]">
          {columns.map(({ title, links }) => (
            <div key={title}>
              <h2 className="mb-3 text-sm font-semibold">{title}</h2>
              <ul className="space-y-2 text-sm leading-relaxed">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass} {...("slug" in link ? { "data-track-action": "service_area_click", "data-track-label": `area_${link.slug}` } : {})}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-[var(--color-border)]">
        <p className="mx-auto max-w-screen-2xl px-6 py-4 text-sm leading-relaxed lg:px-12">© 2026 Tidewater Pest &amp; Wildlife Control. All rights reserved.</p>
      </div>
    </footer>
  );
}
