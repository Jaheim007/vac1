import { ArrowUpRight, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { childrenWebsites } from "@/data/content";

const WebsiteShowcase = () => (
  <section id="sites" aria-labelledby="sites-heading" className="scroll-mt-20 py-16 md:py-24">
    <div className="container">
      <div data-reveal className="grid gap-5 lg:grid-cols-[1.25fr_1fr] lg:items-end">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent">
            <Globe className="h-4 w-4" /> Les jeunes créateurs
          </p>
          <h2 id="sites-heading" className="mt-4 font-display text-4xl leading-tight md:text-5xl">Leurs premiers sites web.</h2>
        </div>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground lg:pb-1">
          Des idées devenues réalité. Découvrez les univers qu'ils ont imaginés et créés pendant les Vacances Intelligentes.
        </p>
      </div>
      <div className="reveal-group mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {childrenWebsites.map((site, index) => (
          <article key={site.url} data-reveal className="showcase-card min-w-0 overflow-hidden rounded-lg border border-border bg-card">
            <Button asChild variant="ghost" className="group block h-auto w-full whitespace-normal rounded-none p-0 text-left font-normal hover:bg-card hover:text-card-foreground">
              <a href={site.url} target="_blank" rel="noopener noreferrer" aria-label={`Visiter le site de ${site.name} (nouvel onglet)`}>
                <div className="relative aspect-video overflow-hidden border-b border-border bg-secondary">
                  <img src={site.image.src} alt={site.image.alt} width={1920} height={1080} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.025]" />
                  <span aria-hidden="true" className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-primary transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="p-5 md:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{site.name}</span>
                    <span className="font-display text-sm text-accent">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold leading-snug text-card-foreground">{site.title}</h3>
                  <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-muted-foreground">{site.description}</p>
                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-border pt-4">
                    <span className="text-xs text-muted-foreground">{site.category}</span>
                    <span className="flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-accent">Visiter <ArrowUpRight className="h-4 w-4" /></span>
                  </div>
                </div>
              </a>
            </Button>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default WebsiteShowcase;