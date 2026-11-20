import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "@/assets/hacktualiz-logo-color.png.asset.json";

const links = [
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
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              {l.label}
            </a>
          ))}
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-border bg-background md:hidden">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block px-6 py-4 font-medium text-foreground">
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};

export default SiteHeader;
