import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — Applications mobiles, logiciels & IT",
  description:
    "Services Bell & Co : création d’applications mobiles, développement de logiciels sur mesure et accompagnement informatique au Maroc.",
  alternates: { canonical: "/services" },
  keywords: [
    "création application mobile",
    "développement logiciel Maroc",
    "accompagnement informatique",
    "agence digitale",
  ],
};

export default function ServicesPage() {
  return (
    <div>
      <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <SectionHeading
          eyebrow="Services"
          title="Applications mobiles, logiciels & accompagnement IT"
          description="Bell & Co intervient de la conception à la mise en production : apps mobiles, logiciels métiers et suivi informatique."
        />

        <div className="mt-14 space-y-8">
          {services.map((service, index) => (
            <article
              key={service.slug}
              className="grid overflow-hidden rounded-2xl border border-line bg-night-2 md:grid-cols-2"
            >
              <div
                className={`relative min-h-[240px] md:min-h-[320px] ${
                  index % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col justify-center p-7 md:p-10">
                <p className="font-display text-4xl font-bold text-signal-soft/40">
                  0{index + 1}
                </p>
                <h2 className="font-display mt-3 text-2xl font-bold text-mist md:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  {service.summary}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-3">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-xl border border-line bg-night/50 px-4 py-3 text-sm font-medium text-mist"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap gap-3">
          <Button href="/contact">Discuter d’un besoin</Button>
          <Button href="/realisations" variant="ghost">
            Voir les réalisations
          </Button>
        </div>
      </div>
    </div>
  );
}
