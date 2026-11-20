import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import WorkList from "@/components/site/WorkList";
import Footer from "@/components/Footer";
import { gallery, intelligences, intelligenceWork, intelligenceIllustrations } from "@/data/content";

const Index = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <img src={gallery[0].src} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/40" />
        <div className="container relative py-24 md:py-36">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground/70">
            Hacktualiz · Journée 1
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl leading-[1.05] md:text-7xl">
            Vacances Intelligentes
          </h1>
          <p className="mt-6 max-w-xl text-lg text-primary-foreground/80">
            Les 8 types d'intelligences selon Howard Gardner. Chaque participant a découvert la sienne — et l'a présentée.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#travaux" className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-semibold text-accent-foreground transition-opacity hover:opacity-90">
              Voir les travaux <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#galerie" className="inline-flex items-center rounded-md border border-primary-foreground/30 px-6 py-3 font-semibold transition-colors hover:bg-primary-foreground/10">
              Galerie
            </a>
          </div>
          <dl className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-primary-foreground/20 pt-8">
            {[["8", "Intelligences"], ["10", "Participants"], ["20", "Présentations"]].map(([v, l]) => (
              <div key={l}>
                <dt className="font-display text-4xl">{v}</dt>
                <dd className="mt-1 text-xs uppercase tracking-wider text-primary-foreground/70">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Programme */}
      <section id="programme" className="scroll-mt-16 py-20 md:py-28">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-[1fr_1.4fr] md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Le programme</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">Les 8 intelligences de Gardner</h2>
            </div>
            <p className="text-muted-foreground md:text-lg">
              Chaque personne possède un mélange unique de ces intelligences. Lors de cette première journée, les enfants et ados ont exploré chacune d'elles pour identifier celles qui leur ressemblent le plus.
            </p>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {intelligences.map((i) => (
              <article key={i.n} className="min-w-0 bg-card">
                <img
                  src={intelligenceIllustrations[i.n]?.src}
                  alt={intelligenceIllustrations[i.n]?.alt ?? i.title}
                  loading="lazy"
                  width={640}
                  height={640}
                  className="aspect-square w-full object-cover"
                />
                <div className="p-6">
                <span className="font-display text-sm text-accent">{i.n}</span>
                <h3 className="mt-3 break-words text-lg font-semibold">{i.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{i.text}</p>
                <ul className="mt-4 space-y-1 text-sm text-foreground/80">
                  {i.examples.map((e) => <li key={e}>— {e}</li>)}
                </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Travaux */}
      <section id="travaux" className="scroll-mt-16 bg-secondary py-20 md:py-28">
        <div className="container">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Travaux</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">Les présentations des participants</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
            Chacun a préparé et présenté son propre support sur son type d'intelligence.
          </p>
          <div className="mt-12">
            <WorkList items={intelligenceWork} />
          </div>
          <Link to="/presentations" className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline">
            Voir aussi les présentations personnelles <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Galerie */}
      <section id="galerie" className="scroll-mt-16 py-20 md:py-28">
        <div className="container">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">Galerie</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">La cérémonie de remise des certificats</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {gallery.map((g, i) => (
              <button
                key={g.src}
                onClick={() => setLightbox(i)}
                className={`group overflow-hidden rounded-lg ${i === 0 ? "md:col-span-2" : ""}`}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${i === 0 ? "aspect-[16/8]" : "aspect-video"}`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/90 p-4" onClick={() => setLightbox(null)}>
          <button className="absolute right-4 top-4 text-background" aria-label="Fermer"><X className="h-7 w-7" /></button>
          <img src={gallery[lightbox].src} alt={gallery[lightbox].alt} className="max-h-[90vh] max-w-full rounded-md" />
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Index;
