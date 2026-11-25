import { useRef, useState } from "react";
import { ArrowUpRight, Film, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { celebration } from "@/data/content";

const CelebrationVideo = () => {
  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [error, setError] = useState(false);

  const playVideo = () => {
    setStarted(true);
    const video = player.current;
    if (!video) return;
    video.src = celebration.src;
    void video.play().catch(() => {
      // Native controls remain available if the browser requires another gesture.
    });
  };

  return (
    <section id="video" aria-labelledby="video-heading" className="scroll-mt-16 bg-secondary py-16 md:py-24">
      <div className="container">
        <div className="mb-9 grid gap-5 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent"><Film className="h-4 w-4" /> Un moment à partager</p>
            <h2 id="video-heading" className="mt-4 font-display text-4xl leading-tight md:text-5xl">La fierté, en images.</h2>
          </div>
          <p className="max-w-xl leading-relaxed text-muted-foreground">Les sourires, le gâteau, la joie d'être ensemble. Un souvenir de la célébration de leurs accomplissements.</p>
        </div>
        <div className="relative aspect-video overflow-hidden rounded-lg bg-foreground">
          <video ref={player} poster={celebration.poster} controls={started && !error} playsInline preload="none" aria-label={celebration.title} onError={() => setError(true)} className="h-full w-full object-contain" />
          {!started && (
            <Button variant="ghost" onClick={playVideo} aria-label="Lire la vidéo de la célébration" className="group absolute inset-0 h-full w-full rounded-none p-0 hover:bg-transparent">
              <span className="flex h-20 w-20 items-center justify-center rounded-full border border-primary-foreground/50 bg-primary text-primary-foreground shadow-lg transition-transform motion-safe:group-hover:scale-110 md:h-24 md:w-24">
                <Play className="ml-1 h-7 w-7 fill-current md:h-8 md:w-8" />
              </span>
            </Button>
          )}
          {error && (
            <div role="alert" className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-foreground p-6 text-center text-background">
              <p>La vidéo ne peut pas être lue ici.</p>
              <Button asChild variant="secondary"><a href={celebration.src} target="_blank" rel="noopener noreferrer">Ouvrir la vidéo <ArrowUpRight /></a></Button>
            </div>
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
          <p>{celebration.title}</p>
          <span className="font-medium tabular-nums">00:19</span>
        </div>
      </div>
    </section>
  );
};

export default CelebrationVideo;