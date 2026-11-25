import logo from "@/assets/hacktualiz-logo-white.png.asset.json";

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container grid gap-10 py-14 md:grid-cols-3">
      <div>
        <img src={logo.url} alt="Hacktualiz" className="h-14 w-auto" />
        <p className="mt-4 max-w-xs text-sm text-primary-foreground/70">
          Vacances Intelligentes — un programme Hacktualiz pour révéler le potentiel de chaque enfant et adolescent.
        </p>
      </div>
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/60">Navigation</h4>
        <ul className="mt-4 space-y-2 text-sm">
          <li><a href="/#sites" className="hover:underline">Les sites des enfants</a></li>
          <li><a href="/#video" className="hover:underline">Le film de la célébration</a></li>
          <li><a href="/#programme" className="hover:underline">Le programme</a></li>
          <li><a href="/#travaux" className="hover:underline">Travaux des participants</a></li>
          <li><a href="/#galerie" className="hover:underline">Galerie</a></li>
          <li><a href="/presentations" className="hover:underline">Présentations personnelles</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/60">Référence</h4>
        <p className="mt-4 text-sm text-primary-foreground/80">
          Basé sur la théorie des intelligences multiples de Howard Gardner (1983).
        </p>
      </div>
    </div>
    <div className="border-t border-primary-foreground/15">
      <div className="container py-6 text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} Hacktualiz · Formation · Certification · Intégration
      </div>
    </div>
  </footer>
);

export default Footer;
