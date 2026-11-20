import SiteHeader from "@/components/site/SiteHeader";
import WorkList from "@/components/site/WorkList";
import Footer from "@/components/Footer";
import { personalWork } from "@/data/content";

const Presentations = () => (
  <div className="min-h-screen bg-background">
    <SiteHeader />
    <section className="bg-primary text-primary-foreground">
      <div className="container py-20 md:py-28">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-foreground/70">Vacances Intelligentes</p>
        <h1 className="mt-4 font-display text-5xl md:text-6xl">Présentations personnelles</h1>
        <p className="mt-5 max-w-xl text-lg text-primary-foreground/80">
          Chaque participant se présente : sa personnalité, ses passions et son univers.
        </p>
      </div>
    </section>
    <section className="py-20">
      <div className="container">
        <WorkList items={personalWork} />
      </div>
    </section>
    <Footer />
  </div>
);

export default Presentations;
