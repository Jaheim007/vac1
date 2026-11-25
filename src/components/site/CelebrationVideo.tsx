import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Film, Maximize2, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { celebration } from "@/data/content";

const CelebrationVideo = () => {
  const preview = useRef<HTMLVideoElement>(null);
  const previewFrame = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [previewPaused, setPreviewPaused] = useState(false);
  const [previewAllowed, setPreviewAllowed] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const video = preview.current;
    const frame = previewFrame.current;
    if (!video || !frame || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;

    const syncPlayback = () => {
      const allowed = !preference.matches && !connection?.saveData;
      setPreviewAllowed(allowed);
      if (allowed && visible && !open && !previewPaused && !document.hidden) {
        if (!video.getAttribute("src")) video.src = celebration.preview;
        video.muted = true;
        void video.play().catch(() => { /* The poster and explicit play button remain available. */ });
      } else video.pause();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      syncPlayback();
    }, { threshold: 0.2 });
    observer.observe(frame);
    syncPlayback();
    preference.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      video.pause();
      observer.disconnect();
      preference.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [open, previewPaused]);

  return (
    <section id="video" aria-labelledby="video-heading" className="scroll-mt-16 bg-secondary py-16 md:py-24">
      <div className="container">
        <div data-reveal className="mb-9 grid gap-5 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent"><Film className="h-4 w-4" /> Un moment à partager</p>
            <h2 id="video-heading" className="mt-4 font-display text-4xl leading-tight md:text-5xl">La fierté, en images.</h2>
          </div>
          <p className="max-w-xl leading-relaxed text-muted-foreground">Les sourires, le gâteau, la joie d'être ensemble. Un souvenir de la célébration de leurs accomplissements.</p>
        </div>
        <div ref={previewFrame} data-reveal className="relative aspect-video overflow-hidden rounded-lg bg-foreground">
          <video ref={preview} poster={celebration.poster} muted loop playsInline preload="none" aria-hidden="true" className="h-full w-full object-cover" />
          <div aria-hidden="true" className="video-scrim pointer-events-none absolute inset-0" />
          <Button variant="ghost" onClick={() => { setError(false); setOpen(true); }} aria-label="Lire la vidéo de la célébration" className="group absolute inset-0 h-full w-full rounded-none p-0 hover:bg-transparent">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-primary-foreground/50 bg-primary text-primary-foreground shadow-lg transition-transform motion-safe:group-hover:scale-110 md:h-24 md:w-24">
              <Play className="ml-1 h-6 w-6 fill-current md:h-8 md:w-8" />
            </span>
          </Button>
          <span aria-hidden="true" className="pointer-events-none absolute bottom-4 left-5 hidden text-sm font-semibold text-primary-foreground sm:block">La célébration · 00:19</span>
          {previewAllowed && (
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => setPreviewPaused((paused) => !paused)} aria-label={previewPaused ? "Reprendre l'aperçu animé" : "Mettre l'aperçu en pause"} className="absolute bottom-3 right-3 border border-primary-foreground/30 bg-foreground/60 text-primary-foreground hover:bg-foreground/80 hover:text-primary-foreground">
                  {previewPaused ? <Play /> : <Pause />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>{previewPaused ? "Reprendre l'aperçu" : "Mettre l'aperçu en pause"}</TooltipContent>
            </Tooltip>
          )}
        </div>
        <div data-reveal className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
          <p>{celebration.title}</p>
          <Button variant="outline" onClick={() => { setError(false); setOpen(true); }} className="shrink-0"><Maximize2 /> Ouvrir le film</Button>
        </div>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-[calc(100%-1rem)] max-w-6xl gap-4 overflow-hidden border-border bg-background p-3 pt-12 sm:p-6 sm:pt-12">
          <div>
            <DialogTitle>{celebration.title}</DialogTitle>
            <DialogDescription className="mt-2">{celebration.description}</DialogDescription>
          </div>
          {!error ? (
            <video src={celebration.src} poster={celebration.poster} autoPlay controls playsInline preload="metadata" aria-label="Film complet de la célébration" onError={() => setError(true)} className="max-h-[65dvh] w-full bg-foreground object-contain" />
          ) : (
            <p role="alert" className="py-8 text-center text-muted-foreground">La vidéo ne peut pas être lue ici. Vous pouvez l'ouvrir dans un nouvel onglet.</p>
          )}
          <div className="flex justify-end">
            <Button asChild variant="outline"><a href={celebration.src} target="_blank" rel="noopener noreferrer">Ouvrir dans un nouvel onglet <ArrowUpRight /></a></Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default CelebrationVideo;