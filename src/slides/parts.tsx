import type { ReactNode } from "react";
import logo from "@/assets/logo.png";
import pattern from "@/assets/pattern.png";

type Tone = "light" | "red" | "ink";

export function SlideLayout({
  children,
  tone = "light",
  section,
  page,
}: {
  children: ReactNode;
  tone?: Tone;
  section?: string;
  page?: number;
}) {
  const cls = tone === "red" ? "slide-red" : tone === "ink" ? "slide-ink" : "";
  return (
    <div className={`slide-content ${cls}`}>
      {tone === "light" ? (
        <>
          <img src={pattern} alt="" className="absolute -right-[40px] bottom-[60px] h-[360px] w-[260px] object-cover opacity-[0.12]" />
          <div className="slide-tagline absolute bottom-0 left-1/2 flex h-[54px] w-[1200px] -translate-x-1/2 items-center justify-center text-[20px]">
            People Develop Countries … We Develop P.E.O.P.L.E.
          </div>
        </>
      ) : (
        <img src={pattern} alt="" className="absolute bottom-0 left-0 h-[70px] w-full object-cover opacity-90" />
      )}
      <div className="absolute inset-x-[110px] top-[56px] flex items-center justify-between">
        <span className={`slide-kicker ${tone === "light" ? "text-primary" : "opacity-80"}`}>{section}</span>
        {tone === "light" ? (
          <span className="flex h-[64px] items-center rounded-[32px_12px_32px_12px] bg-primary px-7 shadow-[0_14px_30px_-12px_var(--primary)]">
            <img src={logo} alt="ITI" className="h-[40px]" />
          </span>
        ) : (
          <img src={logo} alt="ITI" className="h-[56px]" />
        )}
      </div>
      <div className="absolute inset-x-[110px] bottom-[100px] top-[150px]">{children}</div>
      {page !== undefined && (
        <div
          className={`slide-chrome absolute bottom-[100px] right-[110px] slide-mono ${tone === "light" ? "text-muted-foreground" : "opacity-70"}`}
          style={{ bottom: tone === "light" ? 70 : 96 }}
        >
          GenAI & Prompt Engineering · {String(page).padStart(2, "0")}
        </div>
      )}
    </div>
  );
}

export function Title({ kicker, children }: { kicker?: string; children: ReactNode }) {
  return (
    <div className="mb-12">
      {kicker && <div className="slide-kicker mb-5 text-muted-foreground">{kicker}</div>}
      <h2 className="slide-title">{children}</h2>
      <div className="mt-5 h-[6px] w-[120px] rounded-full bg-[image:var(--gradient-red)]" />
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`slide-card p-10 ${className}`}>{children}</div>;
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="slide-chrome slide-mono inline-flex rounded-full bg-primary-soft px-5 py-2 font-semibold text-primary-deep">
      {children}
    </span>
  );
}

export function Prompt({ children, label = "PROMPT" }: { children: ReactNode; label?: string }) {
  return (
    <div className="slide-prompt p-10">
      <div className="slide-chrome mb-4 text-primary">{`> ${label}`}</div>
      <div className="slide-caption leading-[1.55]">{children}</div>
    </div>
  );
}
