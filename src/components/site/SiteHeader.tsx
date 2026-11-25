import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/hacktualiz-logo-color.png.asset.json";

const links = [
  { href: "/#sites", label: "Leurs sites" },
  { href: "/#video", label: "Le film" },
  { href: "/#programme", label: "Programme" },
  { href: "/#travaux", label: "Travaux" },
  { href: "/#galerie", label: "Galerie" },
  { href: "/presentations", label: "Présentations" },
];

const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" aria-label="Hacktualiz — accueil">
          <img src={logo.url} alt="Hacktualiz" className="h-11 w-auto" />
        </Link>
        <nav aria-label="Navigation principale" className="hidden items-center gap-4 xl:gap-6 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              {l.label}
            </a>
          ))}
          <Button asChild size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90"><a href="/#inscription">S'inscrire</a></Button>
        </nav>
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={open} aria-controls="mobile-menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Navigation mobile" className="border-t border-border bg-background lg:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block px-6 py-4 font-medium text-foreground">
              {l.label}
            </a>
          ))}
          <div className="px-6 pb-4"><Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90"><a href="/#inscription" onClick={() => setOpen(false)}>S'inscrire</a></Button></div>
        </nav>
      )}
    </header>
  );
};

export default SiteHeader;
