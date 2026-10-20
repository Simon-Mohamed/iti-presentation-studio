import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { slides } from "@/slides/slides";

export const Route = createFileRoute("/")({
  validateSearch: (q: Record<string, unknown>): { s?: number; print?: boolean } => {
    const res: { s?: number; print?: boolean } = {};
    if (q["s"] !== undefined) {
      res.s = Math.min(Math.max(Number(q["s"]) || 1, 1), slides.length);
    }
    if (q["print"] !== undefined) {
      res.print = true;
    }
    return res;
  },
  head: () => ({
    meta: [
      { title: "Generative AI & Prompt Engineering — ITI Lecture" },
      { name: "description", content: "ITI lecture deck: Generative AI fundamentals, tools, prompt engineering techniques, and responsible use." },
      { property: "og:title", content: "Generative AI & Prompt Engineering — ITI" },
      { property: "og:description", content: "From AI basics to prompt frameworks like RTF and RISEN, with a hands-on lab." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Deck,
});

function Scaled({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(el.clientWidth / 1920, el.clientHeight / 1080)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden">
      <div
        className="absolute left-1/2 top-1/2"
        style={{ width: 1920, height: 1080, marginLeft: -960, marginTop: -540, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}

function Deck() {
  const search = Route.useSearch();
  const s = search.s ?? 1;
  const print = search.print;
  const navigate = useNavigate({ from: "/" });
  const [notes, setNotes] = useState(false);
  const idx = s - 1;
  const cur = slides[idx]!;
  const go = useCallback(
    (n: number) => navigate({ search: { s: Math.min(Math.max(n, 1), slides.length) }, replace: true }),
    [navigate],
  );

  useEffect(() => {
    document.title = `${s}/${slides.length} — ${cur.title}`;
  }, [s, idx]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); go(s + 1); }
      else if (["ArrowLeft", "PageUp"].includes(e.key)) go(s - 1);
      else if (e.key === "Home") go(1);
      else if (e.key === "End") go(slides.length);
      else if (e.key.toLowerCase() === "n") setNotes((v) => !v);
      else if (e.key.toLowerCase() === "f") {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [s, go]);

  const touchX = useRef<number | null>(null);

  if (print) {
    return (
      <div className="bg-background">
        {slides.map((sl, i) => (
          <div key={i} className="print-slide">{sl.render(i + 1)}</div>
        ))}
      </div>
    );
  }

  const btn = "rounded-full bg-ink-foreground/10 px-4 py-2 text-sm font-semibold text-ink-foreground hover:bg-primary transition-colors";

  return (
    <div className="flex h-screen flex-col bg-ink">
      <div
        className="min-h-0 flex-1 p-3 md:p-6"
        onTouchStart={(e) => {
          const touch = e.touches[0];
          if (touch) touchX.current = touch.clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const touch = e.changedTouches[0];
          if (!touch) return;
          const dx = touch.clientX - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? s + 1 : s - 1);
          touchX.current = null;
        }}
      >
        <Scaled>
          <div key={idx} className="h-full w-full">{cur.render(s)}</div>
        </Scaled>
      </div>
      {notes && (
        <div dir="rtl" className="max-h-[30vh] overflow-auto border-t border-ink-foreground/10 bg-ink px-8 py-5 font-arabic text-lg leading-relaxed text-ink-foreground">
          <div className="mb-1 text-sm text-primary">ملاحظات المحاضر · {cur.title}</div>
          {cur.notes}
        </div>
      )}
      <div className="flex items-center justify-between gap-3 border-t border-ink-foreground/10 px-4 py-3">
        <div className="flex gap-2">
          <button className={btn} onClick={() => go(s - 1)} aria-label="Previous slide">←</button>
          <button className={btn} onClick={() => go(s + 1)} aria-label="Next slide">→</button>
        </div>
        <div className="font-mono text-sm text-ink-foreground/70">{s} / {slides.length}</div>
        <div className="flex gap-2">
          <button className={btn} onClick={() => setNotes((v) => !v)}>Notes (N)</button>
          <button className={btn} onClick={() => document.documentElement.requestFullscreen()}>Present (F)</button>
          <a className={btn} href="/?print" target="_blank" rel="noreferrer">Print / PDF</a>
        </div>
      </div>
      <div className="h-1 bg-primary transition-all" style={{ width: `${(s / slides.length) * 100}%` }} />
    </div>
  );
}
