import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { images, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "À propos — Agence digitale au Maroc",
  description:
    "Bell & Co est une agence digitale au Maroc spécialisée dans la création d’applications mobiles, les logiciels sur mesure et l’accompagnement informatique.",
  alternates: { canonical: "/a-propos" },
};

const values = [
  {
    title: "Construire utile",
    text: "Chaque livrable doit servir un usage réel : vendre, gérer, automatiser, accompagner.",
  },
  {
    title: "Rester clair",
    text: "Processus simples, décisions expliquées, avancement visible pour vos équipes.",
  },
  {
    title: "Accompagner durablement",
    text: "Au-delà de la livraison : mise en place, prise en main et évolution dans le temps.",
  },
] as const;

export default function AboutPage() {
  return (
    <div>
      <div className="relative min-h-[42vh] overflow-hidden md:min-h-[52vh]">
        <Image
          src={images.about}
          alt="Espace Bell & Co"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/70 to-night/30" />
        <div className="relative mx-auto flex min-h-[42vh] w-full max-w-6xl items-end px-5 pb-12 pt-24 md:min-h-[52vh] md:px-8 md:pb-16">
          <SectionHeading
            eyebrow="À propos"
            title={`${site.name}, partenaire digital & informatique`}
            description="Nous aidons les entreprises à créer des applications et des logiciels, puis à les faire vivre avec un accompagnement informatique concret."
          />
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="max-w-3xl space-y-5 text-base leading-relaxed text-muted md:text-lg">
          <p>
            {site.name} est une agence digitale orientée produit : apps, outils
            métiers et accompagnement IT. Notre approche combine conception,
            développement et suivi — pour des résultats utilisables rapidement.
          </p>
          <p>
            Première version du site : le positionnement est posé. Les textes,
            contacts et photos pourront être remplacés par vos vrais visuels
            (équipe, écrans projets, locaux).
          </p>
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {values.map((value) => (
            <article
              key={value.title}
              className="rounded-2xl border border-line bg-night-2/70 p-6"
            >
              <h2 className="font-display text-xl font-bold text-mist">
                {value.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {value.text}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <Button href="/contact">Travailler avec nous</Button>
        </div>
      </div>
    </div>
  );
}
