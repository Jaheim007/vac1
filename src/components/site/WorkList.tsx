import { ArrowUpRight } from "lucide-react";

type Item = { name: string; topic: string; url: string; image?: { src: string; alt: string } };

const WorkList = ({ items }: { items: Item[] }) => (
  <ul className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
    {items.map((it) => (
      <li key={it.name + it.url} className="bg-card">
        <a
          href={it.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 p-5 transition-colors hover:bg-secondary"
        >
          {it.image ? (
            <img
              src={it.image.src}
              alt={it.image.alt}
              loading="lazy"
              className="h-11 w-11 shrink-0 rounded-md border border-border object-cover"
            />
          ) : (
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary font-display text-lg text-primary-foreground">
              {it.name.charAt(0)}
            </span>
          )}
          <span className="min-w-0 flex-1">
            <span className="block font-semibold text-foreground">{it.name}</span>
            <span className="block truncate text-sm text-muted-foreground">{it.topic}</span>
          </span>
          <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </a>
      </li>
    ))}
  </ul>
);

export default WorkList;
