import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Devis application mobile & logiciel",
  description:
    "Contactez Bell & Co pour un devis : création d’application mobile, développement logiciel ou accompagnement informatique au Maroc.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-signal-hero">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-24">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Parlons de votre projet"
            description="Décrivez votre besoin — app, logiciel ou accompagnement informatique. Appelez, écrivez sur WhatsApp, ou envoyez un message."
          />

          <div className="mt-10 space-y-5 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Email
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-2 inline-block text-base text-mist transition hover:text-signal-soft"
              >
                {site.email}
              </a>
              <p className="mt-1 text-xs text-muted">
                Boîte mail contact à brancher sur le domaine.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Téléphone
              </p>
              <a
                href={`tel:${site.phoneTel}`}
                className="mt-2 inline-block text-base text-mist transition hover:text-signal-soft"
              >
                {site.phoneDisplay}
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                WhatsApp
              </p>
              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex min-h-11 items-center rounded-xl bg-signal px-4 text-sm font-semibold text-white transition hover:bg-signal-soft"
              >
                Écrire sur WhatsApp
              </a>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                Localisation
              </p>
              <p className="mt-2 text-base text-mist">{site.city}</p>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
