import type { ReactNode } from "react";
import logo from "@/assets/logo.png";
import pattern from "@/assets/pattern.png";

type Tone = "light" | "red" | "ink";
type Composition = "cover" | "section" | "closing";

export function SlideLayout({
  children,
  tone = "light",
  section,
  page,
  composition,
}: {
  children: ReactNode;
  tone?: Tone;
  section?: string;
  page?: number;
  composition?: Composition;
}) {
  const cls = tone === "red" ? "slide-red" : tone === "ink" ? "slide-ink" : "";
  const compositionClass = composition ? `slide-${composition}` : "";
  return (
    <div className={`slide-content ${cls} ${compositionClass}`}>
      {tone === "light" ? (
        <>
          <img src={pattern} alt="" className="slide-pattern absolute -right-[40px] bottom-[60px] h-[360px] w-[260px] object-cover" />
          <div className="slide-tagline absolute bottom-[18px] left-1/2 flex h-[48px] w-fit max-w-[900px] -translate-x-1/2 items-center justify-center px-7 text-center">
            People Develop Countries … We Develop P.E.O.P.L.E.
          </div>
        </>
      ) : (
        <img src={pattern} alt="" className="slide-pattern absolute bottom-0 left-0 h-[54px] w-full object-cover" />
      )}
      <div className="absolute inset-x-[110px] top-[56px] flex items-center justify-between">
        <span className={`slide-kicker ${tone === "light" ? "text-primary" : "slide-section-label"}`}>{section}</span>
        {tone === "light" ? (
          <span className="slide-logo-frame flex h-[64px] items-center rounded-[30px_10px_30px_10px] bg-primary px-7">
            <img src={logo} alt="ITI" className="slide-logo h-[40px]" />
          </span>
        ) : (
          <img src={logo} alt="ITI" className="slide-logo h-[56px]" />
        )}
      </div>
      <div className="absolute inset-x-[110px] bottom-[100px] top-[150px]">{children}</div>
      {page !== undefined && (
        <div
          className={`slide-chrome absolute bottom-[100px] right-[110px] slide-mono ${tone === "light" ? "text-muted-foreground" : "opacity-70"}`}
          style={{ bottom: tone === "light" ? 76 : 96 }}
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
      <div className="slide-title-underline mt-5 h-[5px] w-[92px] rounded-full bg-primary" />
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

export function PromptFlowArt() {
  return (
    <div className="prompt-flow-art" aria-hidden="true">
      <svg className="flow-network" viewBox="0 0 640 680" fill="none">
        <path className="flow-connector" d="M214 155C278 155 262 286 320 286" />
        <path className="flow-connector flow-connector-soft" d="M214 176C274 176 270 320 320 320" />
        <path className="flow-connector" d="M410 354C473 354 440 497 510 497" />
        <path className="flow-connector flow-connector-soft" d="M410 382C472 382 462 530 510 530" />
        <path className="flow-neural" d="M290 284L320 320L350 284M290 354L320 320L350 354M320 320L320 390" />
        <circle className="flow-node-dot" cx="290" cy="284" r="8" />
        <circle className="flow-node-dot" cx="350" cy="284" r="8" />
        <circle className="flow-node-dot" cx="290" cy="354" r="8" />
        <circle className="flow-node-dot" cx="350" cy="354" r="8" />
        <circle className="flow-node-dot" cx="320" cy="320" r="11" />
      </svg>
      <div className="flow-card flow-input">
        <span className="flow-label">INPUT</span>
        <div className="flow-code-lines"><i /><i /><i /></div>
      </div>
      <div className="flow-card flow-model">
        <span className="flow-label">MODEL</span>
        <div className="flow-model-stack"><i /><i /><i /><i /><i /><i /><i /><i /></div>
      </div>
      <div className="flow-card flow-output">
        <span className="flow-label">OUTPUT</span>
        <div className="flow-output-lines"><i /><i /><i /></div>
      </div>
    </div>
  );
}
