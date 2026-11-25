import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import SiteHeader from "@/components/site/SiteHeader";
import WorkList from "@/components/site/WorkList";
import WebsiteShowcase from "@/components/site/WebsiteShowcase";
import CelebrationVideo from "@/components/site/CelebrationVideo";
import Footer from "@/components/Footer";
import { gallery, intelligences, intelligenceWork, intelligenceIllustrations, childrenWebsites, personalWork } from "@/data/content";

const Index = () => {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* Hero */}
      <main>
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <img src={gallery[1].src} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="hero-overlay absolute inset-0" />
        <div className="container relative py-10 md:py-16 lg:py-20">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-primary-foreground/80">
            <span aria-hidden="true" className="h-px w-8 bg-accent" /> Hacktualiz · La nouvelle génération
          </p>
          <h1 className="mt-5 max-w-2xl font-display text-5xl leading-[1.05] md:text-6xl lg:text-7xl">
            Vacances Intelligentes
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-primary-foreground/90 md:text-lg">
            Des talents qui se révèlent. Des idées qui prennent vie. Les enfants et ados vous ouvrent les portes de leurs créations.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 md:mt-8">
            <Button asChild size="lg" className="bg-accent px-5 font-semibold text-accent-foreground hover:bg-accent/90">
              <a href="#sites">Découvrir leurs sites <ArrowRight /></a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary-foreground/40 bg-transparent px-5 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
              <a href="#video">Voir le film</a>
            </Button>
          </div>
        </div>
      </section>

      <div className="border-b border-border bg-background">
        <dl className="container grid grid-cols-3 divide-x divide-border py-6">
          {[[childrenWebsites.length, "Sites créés"], [intelligences.length, "Intelligences"], [intelligenceWork.length + personalWork.length, "Présentations"]].map(([value, label]) => (
            <div key={label} className="flex flex-col items-center gap-1 px-1 md:flex-row md:justify-center md:gap-4">
              <dt className="font-display text-3xl text-primary md:text-4xl">{value}</dt>
              <dd className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground sm:text-xs">{label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <WebsiteShowcase />
      <CelebrationVideo />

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

      </main>
      <Footer />
    </div>
  );
};

export default Index;
