import Link from "next/link";
import { nav, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line/60 bg-night-2">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <div className="font-display flex items-center gap-3 text-lg font-bold text-mist">
            <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-signal text-sm font-extrabold text-white">
              B&
            </span>
            {site.name}
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            {site.tagline}. Nous concevons, livrons et accompagnons vos projets
            digitaux.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Navigation
          </p>
          <ul className="mt-4 space-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-mist/85 transition hover:text-signal-soft"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-mist/85">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="transition hover:text-signal-soft"
              >
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.phoneTel}`}
                className="transition hover:text-signal-soft"
              >
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                className="transition hover:text-signal-soft"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </li>
            <li className="text-muted">{site.city}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line/40">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-muted md:flex-row md:items-center md:justify-between md:px-8">
          <p>© 2026 {site.name}. Tous droits réservés.</p>
          <p>Identité Signal Tech · Version 1</p>
        </div>
      </div>
    </footer>
  );
}
