import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/Button";
import { SectionHeading } from "@/components/SectionHeading";
import { images, projects, services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Création d’applications mobiles & logiciels au Maroc",
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[86vh] overflow-hidden">
        <Image
          src={images.hero}
          alt="Création d’applications mobiles et logiciels — Bell & Co Maroc"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/75 to-night/35" />
        <div className="relative mx-auto flex min-h-[86vh] w-full max-w-6xl flex-col justify-end px-5 pb-16 pt-28 md:px-8 md:pb-24">
          <p className="animate-rise font-display text-5xl font-extrabold tracking-tight text-mist md:text-7xl lg:text-8xl">
            {site.name}
          </p>
          <h1 className="animate-rise-delay-1 mt-5 max-w-3xl font-display text-2xl font-semibold leading-tight tracking-tight text-mist md:text-4xl">
            Création d’applications mobiles, logiciels &amp; accompagnement
            informatique au Maroc.
          </h1>
          <p className="animate-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-mist/80 md:text-lg">
            Agence digitale : développement d’apps mobiles, logiciels sur mesure
            et suivi IT pour les entreprises.
          </p>
          <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
            <Button href="/contact">Démarrer un projet</Button>
            <Button href="/services" variant="ghost">
              Nos services
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-line/50">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <SectionHeading
            eyebrow="Services"
            title="Ce que Bell & Co construit avec vous"
            description="Trois expertises claires pour transformer une idée en outil opérationnel."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.slug}
                href="/services"
                className="group overflow-hidden rounded-2xl border border-line bg-night-2 transition hover:border-signal/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-mist group-hover:text-signal-soft">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line/50 bg-night-2/40">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Réalisations"
              title="Applications en cours de développement"
              description="Deux logiciels métier — captures d’écran réelles, statut en cours."
            />
            <Button href="/realisations" variant="ghost">
              Voir tout
            </Button>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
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
                  <h3 className="font-display mt-3 text-2xl font-bold text-mist">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line/50">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-5 py-20 md:grid-cols-2 md:items-center md:px-8 md:py-28">
          <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-line">
            <Image
              src={images.about}
              alt="Espace Bell & Co"
              fill
              className="object-cover"
              sizes="(max-width:768px) 100vw, 50vw"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="À propos"
              title="Une agence orientée produit & informatique"
              description="Bell & Co conçoit, livre et accompagne — apps, logiciels et suivi IT pour des résultats concrets."
            />
            <div className="mt-8">
              <Button href="/a-propos">Découvrir l’agence</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line/50">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-28">
          <SectionHeading
            eyebrow="Expertise"
            title="Pourquoi choisir Bell & Co ?"
            description="Nous aidons les entreprises au Maroc à digitaliser leurs process avec des solutions concrètes."
          />
          <div className="mt-10 max-w-3xl space-y-5 text-base leading-relaxed text-muted md:text-lg">
            <p>
              Vous cherchez une{" "}
              <strong className="font-semibold text-mist">
                application mobile
              </strong>
              , un{" "}
              <strong className="font-semibold text-mist">
                logiciel sur mesure
              </strong>{" "}
              ou un partenaire pour l’
              <strong className="font-semibold text-mist">
                accompagnement informatique
              </strong>{" "}
              ? Bell & Co conçoit, développe et déploie des outils adaptés à
              votre métier.
            </p>
            <p>
              De la création d’applications web et mobiles au développement de
              systèmes d’information, notre équipe vous accompagne de l’idée
              jusqu’à la mise en production — avec un suivi clair et un livrable
              utilisable.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line/50">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 md:px-8 md:py-24">
          <div className="overflow-hidden rounded-3xl bg-signal px-8 py-12 text-white md:px-12 md:py-14">
            <h2 className="font-display max-w-2xl text-3xl font-bold tracking-tight md:text-4xl">
              Un projet d’application mobile, logiciel ou IT ?
            </h2>
            <p className="mt-4 max-w-xl text-base text-white/85">
              Parlons de votre besoin — devis et cadrage sans engagement.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-xl bg-night px-5 py-3 text-sm font-semibold text-mist transition hover:bg-night-2"
              >
                Contactez Bell & Co
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
