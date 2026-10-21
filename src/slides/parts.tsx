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
      {tone === "light" && <div className="absolute left-0 top-0 h-full w-[14px] bg-primary" />}
      {tone !== "light" && (
        <img src={pattern} alt="" className="absolute bottom-0 left-0 h-[70px] w-full object-cover opacity-90" />
      )}
      <div className="absolute inset-x-[110px] top-[56px] flex items-center justify-between">
        <span className={`slide-kicker ${tone === "light" ? "text-primary" : "opacity-80"}`}>{section}</span>
        {tone === "light" ? (
          <span className="flex h-[56px] items-center bg-primary px-6">
            <img src={logo} alt="ITI" className="h-[38px]" />
          </span>
        ) : (
          <img src={logo} alt="ITI" className="h-[56px]" />
        )}
      </div>
      <div className="absolute inset-x-[110px] bottom-[100px] top-[150px]">{children}</div>
      {page !== undefined && (
        <div
          className={`slide-chrome absolute bottom-[100px] right-[110px] slide-mono ${tone === "light" ? "text-muted-foreground" : "opacity-70"}`}
          style={{ bottom: tone === "light" ? 44 : 96 }}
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
      <div className="mt-6 h-[8px] w-[140px] bg-primary" />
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
