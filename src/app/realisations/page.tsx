import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/lib/site";

export const metadata: Metadata = {
  title: "Réalisations — Logiciels & applications en cours",
  description:
    "Réalisations Bell & Co : logiciels métiers et applications en développement (SI dentaire, Ortho).",
  alternates: { canonical: "/realisations" },
};

export default function RealisationsPage() {
  return (
    <div>
      <div className="mx-auto w-full max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <SectionHeading
          eyebrow="Réalisations"
          title="Applications en cours"
          description="Captures d’écran des deux logiciels métier actuellement en développement."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="overflow-hidden rounded-2xl border border-line bg-night-2"
            >
              <div className="relative aspect-[16/10]">
                <Image
                  src={project.image}
                  alt={`Capture ${project.title}`}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width:768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-signal-soft">
                  {project.category} · {project.status}
                </p>
                <h2 className="font-display mt-3 text-2xl font-bold text-mist">
                  {project.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <Button href="/contact">Proposer un projet</Button>
        </div>
      </div>
    </div>
  );
}
