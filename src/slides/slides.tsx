import type { ReactNode } from "react";
import { Card, Prompt, SlideLayout, Tag, Title } from "./parts";
import { mythVsRealitySlide } from "./myth-vs-reality";

export type SlideDef = { title: string; notes: string; render: (page: number) => ReactNode };

const LINKS: Record<string, string> = {
  "ChatGPT": "https://chatgpt.com",
  "ChatGPT Images": "https://chatgpt.com/images",
  "GPT Image": "https://chatgpt.com/images",
  "Gemini": "https://gemini.google.com",
  "Claude": "https://claude.ai",
  "Copilot": "https://copilot.microsoft.com",
  "DeepSeek": "https://chat.deepseek.com",
  "Qwen": "https://chat.qwen.ai",
  "Meta AI": "https://www.meta.ai",
  "Grok": "https://grok.com",
  "Midjourney": "https://www.midjourney.com",
  "Imagen": "https://deepmind.google/models/imagen/",
  "Firefly": "https://firefly.adobe.com",
  "Pika": "https://pika.art",
  "Veo": "https://deepmind.google/models/veo/",
  "Runway": "https://runwayml.com",
  "Kling": "https://klingai.com",
  "GitHub Copilot": "https://github.com/features/copilot",
  "Cursor": "https://cursor.com",
  "Claude Code": "https://claude.com/product/claude-code",
  "Lovable": "https://lovable.dev",
  "Replit Agent": "https://replit.com",
  "Perplexity": "https://www.perplexity.ai",
  "NotebookLM": "https://notebooklm.google.com",
  "Deep Research": "https://openai.com/index/introducing-deep-research/",
  "Elicit": "https://elicit.com",
  "Jasper": "https://www.jasper.ai",
  "ElevenLabs": "https://elevenlabs.io",
  "Descript": "https://www.descript.com",
  "AIVA": "https://www.aiva.ai",
  "Suno": "https://suno.com",
  "OpenAI o-series": "https://openai.com",
  "DeepSeek-R1": "https://github.com/deepseek-ai/DeepSeek-R1",
  "Gemini Thinking": "https://gemini.google.com",
  "Claude extended thinking": "https://claude.ai",
  "Gemini · Guided Learning": "https://gemini.google.com",
  "Claude · Learning mode": "https://claude.ai",
  "Loop-x": "https://loop-x.co",
  "Gemelo AI": "https://gemelo.ai",
  "Alex (Apriora)": "https://www.alex.com",
  "Velents": "https://velents.ai/en/",
  "Nancy AI": "https://www.nancy-ai.com",
  "Mariana AI": "https://marianaai.com",
  "Upwork": "https://www.upwork.com",
  "Khamsat": "https://khamsat.com/services/الذكاء-الاصطناعي",
  "Mostaql": "https://mostaql.com/projects",
  "MaharaTech": "https://maharatech.gov.eg",
  "DeepLearning.AI": "https://www.deeplearning.ai",
  "Coursera": "https://www.coursera.org",
  "ChatGPT Prompt Engineering for Developers": "https://learn.deeplearning.ai/courses/chatgpt-prompt-eng/lesson/dfbds/introduction",
  "Gen-AI: Tools for the Modern Developer": "https://maharatech.gov.eg/course/view.php?id=2299",
  "Exploring Generative AI: Tools, Use Cases & Future Trends": "https://maharatech.gov.eg/course/view.php?id=2294",
  "Advanced Prompt Engineering for Everyone": "https://www.coursera.org/learn/advanced-prompt-engineering-for-everyone",
};

const LINK_PATTERN = new RegExp(
  `(${Object.keys(LINKS)
    .sort((a, b) => b.length - a.length)
    .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|")})`,
);

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="pointer-events-auto relative z-10 cursor-pointer underline decoration-2 underline-offset-4 hover:opacity-70"
    >
      {children}
    </a>
  );
}

// Turns every known tool or site name inside a text into a clickable link.
function Linked({ children }: { children: string }) {
  return (
    <>
      {children.split(LINK_PATTERN).map((part, i) =>
        LINKS[part] ? (
          <Ext key={i} href={LINKS[part]}>
            {part}
          </Ext>
        ) : (
          part
        ),
      )}
    </>
  );
}

function SectionSlide(page: number, num: string, title: string, sub: string) {
  return (
    <SlideLayout tone="red" section={`Part ${num}`} page={page}>
      <div className="rise flex h-full flex-col justify-center">
        <div className="slide-mono text-[220px] font-bold leading-none opacity-25">{num}</div>
        <h2 className="slide-title-lg mt-4">{title}</h2>
        <p className="slide-body-lg mt-8 max-w-[1200px] opacity-85">{sub}</p>
      </div>
    </SlideLayout>
  );
}

export const slides: SlideDef[] = [
  {
    title: "Generative AI & Prompt Engineering",
    notes:
      "رحّب بالطلاب وعرّف نفسك. اسألهم: مين فيكم استخدم ChatGPT النهارده؟ ارفعوا إيديكم. الهدف إنهم يخرجوا قادرين يستخدموا أدوات الـ AI باحتراف وبمسؤولية.",
    render: () => (
      <SlideLayout tone="red" section="Information Technology Institute">
        <div className="rise flex h-full flex-col justify-center">
          <div className="slide-kicker opacity-80">Course · 3h Lecture + 3h Lab</div>
          <h1 className="slide-title-lg mt-8 max-w-[1500px]">
            Generative AI <span className="opacity-60">&</span>
            <br />
            Prompt Engineering
          </h1>
          <p className="slide-body-lg mt-10 max-w-[1100px] opacity-90">
            From "what is AI?" to writing prompts that make AI work for you.
          </p>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Agenda",
    notes: "اعرض خريطة اليوم بسرعة. وضّح إن نص الوقت شرح ونص تطبيق عملي في اللاب.",
    render: (p) => (
      <SlideLayout section="Today's journey" page={p}>
        <Title>Agenda</Title>
        <div className="rise grid grid-cols-3 gap-8">
          {[
            ["01", "From AI to GenAI", "Evolution, definitions, how it works"],
            ["02", "Key terminology", "LLM · Tokens · RAG · Agents …"],
            ["03", "Models & tools", "ChatGPT, Gemini, Claude & more"],
            ["04", "Prompt engineering", "Elements, techniques, frameworks"],
            ["05", "Real-world use", "Use cases, startups, the lab"],
            ["06", "Use it safely", "Limitations, security & privacy"],
          ].map(([n, t, d]) => (
            <Card key={n} className="min-h-[250px]">
              <div className="slide-mono slide-subtitle text-primary">{n}</div>
              <div className="slide-subtitle mt-4">{t}</div>
              <div className="slide-caption mt-3 text-muted-foreground">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
    // --- SLIDE 03 (MaharaTech Talks Resources - PDF p.3) ---
  {
    title: "MaharaTech Talks Resources",
    notes:
      "وضّح للطلاب الموارد المتاحة على منصة مهارة تك مجاناً: كورس 2294 لاستكشاف أدوات الذكاء التوليدي واتجاهاته، وكورس 2299 المخصص لأدوات المطور العصري.",
    render: (p) => (
      <SlideLayout section="Recommended Resources" page={p}>
        <Title kicker="MaharaTech Talks">Self-Paced Learning Resources</Title>
        <p className="slide-body-lg max-w-[1300px]">
          Access official self-paced video modules on MaharaTech to reinforce key concepts discussed in this course:
        </p>
        <div className="rise mt-12 grid grid-cols-2 gap-10">
          <Card>
            <span className="slide-caption text-primary font-bold">COURSE #2294</span>
            <div className="slide-subtitle font-bold mt-2">Exploring Generative AI: Tools & Future Trends</div>
            <p className="slide-body mt-4 text-muted-foreground">
              A comprehensive walkthrough of the generative landscape, practical use cases, and workforce shifts.
            </p>
            <div className="slide-mono slide-caption text-primary mt-6">
              <Ext href="https://maharatech.gov.eg/course/view.php?id=2294">maharatech.gov.eg/course/view.php?id=2294</Ext>
            </div>
          </Card>
          <Card>
            <span className="slide-caption text-primary font-bold">COURSE #2299</span>
            <div className="slide-subtitle font-bold mt-2">Gen-AI: Tools for the Modern Developer</div>
            <p className="slide-body mt-4 text-muted-foreground">
              Actionable techniques for developers leveraging modern LLMs for coding, refactoring, and debugging.
            </p>
            <div className="slide-mono slide-caption text-primary mt-6">
              <Ext href="https://maharatech.gov.eg/course/view.php?id=2299">maharatech.gov.eg/course/view.php?id=2299</Ext>
            </div>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

{
  title: "Generative AI & Prompt Engineering",
  notes:
    "Introduce Generative AI as a creative technology. Explain how it learns patterns from large datasets and transforms them into new content. Ask students to share examples of how they have used AI tools.",
  render: (p) => (
    <SlideLayout section="Introduction" page={p}>
      <div className="flex h-full flex-col">
        <Title kicker="The big picture">Generative AI & Prompt Engineering</Title>

        <ul className="rise flex flex-1 flex-col justify-center gap-7">
          {[
            "Generative AI creates new content like text, images, and music from data.",
            "It learns patterns from huge datasets to produce human-like output.",
            "It’s revolutionizing fields from education to entertainment to software development.",
            "Generative AI is not just smart—it’s creative.",
            "With the right prompt, Generative AI can write, draw, or even code.",
          ].map((point, index) => (
            <li key={index} className="flex items-start gap-7">
              <span className="mt-[15px] size-3 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <p className="slide-body-lg leading-[1.35]">{point}</p>
            </li>
          ))}
        </ul>

        <div className="mt-7 border-t-2 border-primary/20 pt-6">
          <p className="slide-subtitle font-bold text-primary">
            Prompt Engineering and Beyond: The Human Touch that Powers Generative AI Success
          </p>
        </div>
      </div>
    </SlideLayout>
  ),
},
  {
    title: "Part 1 — From AI to GenAI",
    notes: "انتقال للجزء الأول.",
    render: (p) => SectionSlide(p, "01", "From AI to Generative AI", "How we got here — and what actually changed."),
  },
  {
    title: "AI vs ML vs DL vs GenAI",
    notes:
      "وضّح إنها دوائر جوه بعض: كل GenAI هو Deep Learning، وكل DL هو ML، وكل ML هو AI. اطلب منهم أمثلة من موبايلاتهم: Face ID = DL، ترشيحات Netflix = ML.",
    render: (p) => (
      <SlideLayout section="Definitions" page={p}>
        <div className="grid h-full grid-cols-[760px_1fr] items-center gap-20">
          <div className="relative h-[760px] w-[760px]">
            {[
              [760, "bg-primary-soft", "AI", "text-primary-deep"],
              [580, "bg-primary/30", "ML", "text-primary-deep"],
              [400, "bg-primary/60", "DL", "text-primary-foreground"],
              [220, "bg-primary", "GenAI", "text-primary-foreground"],
            ].map(([s, bg, l, fg]) => (
              <div
                key={l as string}
                className={`absolute bottom-0 left-1/2 flex -translate-x-1/2 justify-center rounded-full ${bg}`}
                style={{ width: s as number, height: s as number }}
              >
                <span className={`slide-subtitle mt-8 ${l === "GenAI" ? "mt-[85px]" : ""} ${fg}`}>{l}</span>
              </div>
            ))}
          </div>
          <div className="rise space-y-7">
            {[
              ["Artificial Intelligence", "Machines mimicking human intelligence — reasoning, learning, problem solving.", "A customer-service chatbot"],
              ["Machine Learning", "Learns from data instead of being explicitly programmed.", "Netflix recommendations"],
              ["Deep Learning", "Multi-layer neural networks for images, speech and text.", "Face unlock on your phone"],
              ["Generative AI", "Creates new content — text, images, audio, code.", "ChatGPT drafting an email"],
            ].map(([t, d, e]) => (
              <div key={t} className="border-l-[6px] border-primary pl-8">
                <div className="slide-body font-bold">{t}</div>
                <div className="slide-caption mt-1 text-muted-foreground">{d}</div>
                <div className="slide-caption mt-1 text-primary">e.g. {e}</div>
              </div>
            ))}
          </div>
        </div>
      </SlideLayout>
    ),
  },
  mythVsRealitySlide,

  {
    title: "Evolution of AI",
    notes:
      "احكيها كقصة: 1950 تورينج سأل هل الآلة تفكر؟ 1956 ظهر مصطلح AI. 1997 Deep Blue غلب بطل العالم في الشطرنج. 2012 AlexNet بداية ثورة الـ Deep Learning. 2017 جوجل نشرت ورقة Transformer اللي هي أساس كل الـ LLMs. نوفمبر 2022 ChatGPT. ودلوقتي عصر الـ Reasoning والـ Agents.",
    render: (p) => (
      <SlideLayout section="Timeline" page={p}>
        <Title kicker="70 years in one slide">The evolution of AI</Title>
        <div className="relative mt-24">
          <div className="absolute left-0 right-0 top-[38px] h-[6px] rounded bg-primary" />
          <div className="rise grid grid-cols-7 gap-6">
            {[
              ["1950", "Turing Test", "“Can machines think?”"],
              ["1956", "“AI” is born", "Dartmouth workshop"],
              ["1997", "Deep Blue", "Beats chess world champion"],
              ["2012", "Deep Learning", "AlexNet wins ImageNet"],
              ["2017", "Transformer", "“Attention Is All You Need”"],
              ["2022", "ChatGPT", "GenAI goes mainstream"],
              ["Now", "Reasoning & Agents", "AI that plans and acts"],
            ].map(([y, t, d], i) => (
              <div key={y} className="flex flex-col">
                <div
                  className={`mb-10 h-[82px] w-[82px] rounded-full border-[6px] border-primary ${i >= 5 ? "bg-primary" : "bg-card"}`}
                />
                <div className="slide-subtitle slide-mono text-primary">{y}</div>
                <div className="slide-body mt-3 font-bold">{t}</div>
                <div className="slide-caption mt-2 text-muted-foreground">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "The story of AI",
    notes: "من PDF صفحة 9: احكي المراحل كقصة من القواعد المكتوبة يدوياً لحد الذكاء اللي بيبدع.",
    render: (p) => (
      <SlideLayout section={"Timeline"} page={p}>
        <Title kicker={"From logic to creativity"}>{"The story of AI"}</Title>
        <div className="rise space-y-6">
          {[["1950s — The idea begins", "Alan Turing asked: “Can machines think?” This question started the journey of AI."], ["1960s–1980s — Symbolic AI", "Hand-coded rules and logic. Good at specific problems, weak with uncertainty and complex data."], ["1990s–2000s — Machine Learning", "Machines started learning from data: better accuracy and more flexibility."], ["2010s — Deep Learning revolution", "Deeper networks and GPUs: understanding images, speech and language at scale."], ["2020s — Generative AI", "AI doesn't just understand — it creates."]].map(([t, d]) => (
            <div key={t} className="border-l-[6px] border-primary pl-6">
              <div className="slide-body font-bold">{t}</div>
              <div className="slide-caption text-muted-foreground">{d}</div>
            </div>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "More AI milestones",
    notes: "معالم إضافية من التايم لاين في الـ PDF. عدّي عليها بسرعة.",
    render: (p) => (
      <SlideLayout section={"Timeline"} page={p}>
        <Title kicker={"Timeline · continued"}>{"More milestones"}</Title>
        <div className="rise grid grid-cols-4 gap-8">
          {[["1968", "“2001: A Space Odyssey” is released."], ["2010", "The Dow Jones “flash crash”."], ["2011", "Apple introduces Siri on the iPhone 4s."], ["2014", "Amazon's Echo is released."], ["2016", "Partnership on AI is formed. Microsoft's Tay is released and quickly withdrawn."], ["2017", "DeepMind's NHS app test is found to have broken UK privacy law."], ["2018", "Cambridge Analytica scandal. Erica, a robot, becomes a news anchor in Japan."], ["2019", "Q, a genderless voice, is created."]].map(([t, d]) => (
            <Card key={t} className="min-h-[300px]">
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-caption mt-4">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Why do we need to know about Gen AI?",
    notes:
      "ابدأ بسؤال الطلاب عن سبب أهمية فهم Gen AI الآن. اربط الإجابات بتغيّر العمل والتعلّم، وتوفير الوقت، وبناء مهارات قابلة للتطور، والتحقق من النتائج والاستخدام المسؤول.",
    render: (p) => (
      <SlideLayout section="Why it matters" page={p}>
        <Title kicker="The case for AI literacy">Why do we need to know about Gen AI?</Title>
        <div className="rise grid grid-cols-2 gap-8">
          {[
            ["01", "AI is everywhere", "It is changing how we work, learn, communicate and create."],
            ["02", "Boost productivity", "Automate routine tasks and get a useful first draft faster."],
            ["03", "Stay adaptable", "Build skills that transfer as tools and roles continue to evolve."],
            ["04", "Think critically", "Know what AI can and cannot do, verify answers and use it responsibly."],
          ].map(([number, title, description]) => (
            <Card key={number} className="min-h-[230px]">
              <div className="flex items-start gap-6">
                <span className="slide-mono slide-subtitle text-primary">{number}</span>
                <div>
                  <h3 className="slide-subtitle">{title}</h3>
                  <p className="slide-body mt-4 text-muted-foreground">{description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <p className="slide-body-lg mt-7 border-l-8 border-primary pl-6">
          Knowing AI is not about replacing your skills. It is about making them more powerful.
        </p>
      </SlideLayout>
    ),
  },
  {
    title: "Who should learn about Gen AI?",
    notes:
      "وضّح أن Gen AI مناسب للمطورين المتخصصين في AI/ML، ومطوري البرمجيات، ولكل شخص يريد رفع إنتاجيته في أي مهنة.",
    render: (p) => (
      <SlideLayout section="Gen AI is for everyone" page={p}>
        <Title kicker="Every role. Every profession.">Who should learn about Gen AI?</Title>
        <div className="rise grid grid-cols-3 gap-7">
          <Card className="min-h-[600px]">
            <div className="slide-mono slide-subtitle text-primary">01</div>
            <h3 className="slide-subtitle mt-7">AI / Machine Learning Developers</h3>
            <div className="mt-6 h-[6px] w-[90px] rounded-full bg-primary" />
            <p className="slide-body mt-7 text-muted-foreground">
              Design and refine Generative AI models to create more intelligent and efficient AI-driven solutions.
            </p>
          </Card>
          <Card className="min-h-[600px]">
            <div className="slide-mono slide-subtitle text-primary">02</div>
            <h3 className="slide-subtitle mt-7">Software Developers</h3>
            <div className="mt-6 h-[6px] w-[90px] rounded-full bg-primary" />
            <ul className="slide-body mt-7 list-disc space-y-6 pl-7 text-muted-foreground">
              <li>Use AI tools to increase productivity in development tasks.</li>
              <li>Leverage Generative AI APIs to build AI-powered applications.</li>
            </ul>
          </Card>
          <Card className="min-h-[600px]">
            <div className="slide-mono slide-subtitle text-primary">03</div>
            <h3 className="slide-subtitle mt-7">Everyone</h3>
            <div className="mt-6 h-[6px] w-[90px] rounded-full bg-primary" />
            <p className="slide-body mt-7 text-muted-foreground">
              In today’s AI-centric world, everyone should know the basics of Generative AI and use AI tools in their
              workflows to boost productivity—whatever their profession.
            </p>
          </Card>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Why are we here?",
    notes:
      "افتح بنقاش: الـ AI مش هياخد شغلك، لكن اللي بيستخدم AI كويس ممكن ياخده. ركّز على إن الفرق هو المهارة البشرية في توجيه الأداة (الـ Prompt).",
    render: (p) => (
      <SlideLayout tone="ink" section="The big idea" page={p}>
        <div className="rise flex h-full flex-col justify-center">
          <p className="slide-title-lg max-w-[1600px]">
            "AI won't replace you.
            <br />A person <span className="text-primary">using AI</span> might."
          </p>
          <p className="slide-body-lg mt-12 max-w-[1300px] opacity-75">
            Generative AI is not just smart — it's creative. With the right prompt it can write, draw, analyse and
            code. The human touch is what makes it succeed.
          </p>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Gen AI at work — statistics",
    notes: "وضّح إن كل رقم له عينة وتاريخ: رقم Gallup للموظفين في أمريكا بس، ورقم Microsoft لمستخدمي AI. وكمان 39% من المشاركين في استبيان McKinsey 2026 متوقعين انخفاض العمالة بسبب AI خلال السنة الجاية.",
    render: (p) => (
      <SlideLayout section="AI at work" page={p}>
        <Title kicker="Will AI replace jobs?">Gen AI at work: latest statistics</Title>
        <div className="rise grid grid-cols-3 gap-8">
          {[["53%", "of US employees use AI at work at least a few times a year.", "Gallup, Q3 2026", "https://www.gallup.com/699797/indicator-artificial-intelligence.aspx"], ["~9 in 10", "survey respondents report regular AI use in at least one business function.", "McKinsey, Aug 2026", "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai"], ["66%", "of AI users surveyed say AI lets them spend more time on high-value work.", "Microsoft Work Trend Index, May 2026", "https://www.microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization"], ["26%", "productivity gain in software development reported by studies (14–15% in customer support).", "Stanford AI Index 2026", "https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_4_economy.pdf"], ["41%", "of employers plan to reduce their workforce as AI automates tasks.", "WEF Future of Jobs, Jan 2025", "https://www.weforum.org/media/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces"], ["77%", "of employers plan to upskill their workers.", "WEF Future of Jobs, Jan 2025", "https://www.weforum.org/media/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces"]].map(([n, d, source, url]) => (
            <Card key={n + source + d} className="min-h-[250px] p-8">
              <div className="slide-subtitle text-primary">{n}</div>
              <div className="slide-caption mt-3">{d}</div>
              <div className="slide-caption mt-3 text-muted-foreground">
                <Ext href={url}>{source}</Ext>
              </div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "GenAI market share 2024",
    notes: "المصدر: IoT Analytics، مارس 2025. بيانات 2024 وبعضها تقديري. تعريف فئة النماذج والمنصات: foundation models and model management platforms.",
    render: (p) => (
      <SlideLayout section={"The market"} page={p}>
        <Title kicker={"Leading vendors"}>{"Market share, 2024"}</Title>
        <div className="rise grid grid-cols-3 gap-8">
          {[["Data center GPUs", "NVIDIA 92% · AMD 4% · Huawei 2%"], ["Models & platforms", "Microsoft 39% · AWS 19% · Google 15% · OpenAI 9%"], ["Services", "Accenture 7% · Deloitte 3% · IBM 2% · McKinsey 2% · BCG 2%"]].map(([t, d]) => (
            <Card key={t} className="min-h-[420px]">
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body-lg mt-4">{d}</div>
            </Card>
          ))}
        </div>
        <p className="slide-caption mt-8 text-muted-foreground">Source:{" "}
          <Ext href="https://iot-analytics.com/leading-generative-ai-companies/">IoT Analytics, March 2025</Ext>. 2024 data; some
          shares are estimates.</p>
      </SlideLayout>
    ),
  },
  {
    title: "What is Generative AI?",
    notes:
      "التعريف: نوع من الـ AI بيتعلم الأنماط من بيانات ضخمة وبعدين يولّد محتوى جديد شبهها. الفرق الجوهري: الـ AI التقليدي بيصنّف أو يتوقع (هل الإيميل spam؟)، الـ GenAI بيخلق (اكتبلي إيميل).",
    render: (p) => (
      <SlideLayout section="Introducing GenAI" page={p}>
        <Title kicker="Definition">What is Generative AI?</Title>
        <p className="slide-body-lg max-w-[1500px]">
          A subset of AI that <span className="hl font-bold">learns the patterns</span> of its training data and then{" "}
          <span className="hl font-bold">generates new content</span> with similar characteristics — text, images, audio,
          video, code and synthetic data.
        </p>
        <div className="rise mt-16 grid grid-cols-2 gap-10">
          <Card>
            <Tag>Traditional AI</Tag>
            <div className="slide-subtitle mt-6">Predicts & classifies</div>
            <div className="slide-body mt-4 text-muted-foreground">“Is this email spam?” → Yes / No</div>
          </Card>
          <Card className="border-primary">
            <Tag>Generative AI</Tag>
            <div className="slide-subtitle mt-6">Creates</div>
            <div className="slide-body mt-4 text-muted-foreground">“Write a polite reply to this email” → a new email</div>
          </Card>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Gen AI tools by content type",
    notes: "اسألهم عن أداة جربوها في كل نوع.",
    render: (p) => (
      <SlideLayout section={"Introducing GenAI"} page={p}>
        <Title kicker={"Text · Visual · Audio · Code"}>{"What can it generate?"}</Title>
        <div className="rise grid grid-cols-3 gap-8">
          {[["Text", "ChatGPT: essays, summaries, poetry. Jasper: marketing copy."], ["Images", "ChatGPT Images: artwork from prompts. Midjourney: stylized illustrations."], ["Video & animation", "Runway: text to short clips. Pika: animated scenes."], ["Code", "GitHub Copilot: code suggestions. Replit Agent: building and debugging small apps."], ["Speech & voice", "ElevenLabs: voice generation. Descript: editing audio with AI voice."], ["Music", "AIVA: classical-style music. Suno: songs from a theme or lyrics."]].map(([t, d]) => (
            <Card key={t} className="min-h-[270px]">
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body mt-4"><Linked>{d}</Linked></div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "How an LLM thinks",
    notes:
      "أهم فكرة في المحاضرة: الـ LLM بيتوقع الكلمة (التوكن) الجاية الأكثر احتمالاً، واحدة واحدة. ده بيفسر ليه الـ Prompt مهم جداً: إنت بتحدد السياق اللي هيتوقع على أساسه. وبيفسر الـ hallucination: هو بيولّد كلام 'منطقي الشكل' مش بالضرورة صحيح.",
    render: (p) => (
      <SlideLayout section="Under the hood" page={p}>
        <Title kicker="The core mechanic">It predicts the next token</Title>
        <div className="slide-mono slide-subtitle flex flex-wrap items-center gap-4">
          {["The", "capital", "of", "Egypt", "is"].map((w) => (
            <span key={w} className="rounded-2xl bg-muted px-6 py-3">
              {w}
            </span>
          ))}
          <span className="rounded-2xl border-4 border-dashed border-primary px-6 py-3 text-primary">?</span>
        </div>
        <div className="rise mt-14 w-[900px] space-y-5">
          {[
            ["Cairo", 92],
            ["a", 4],
            ["located", 2],
            ["Alexandria", 1],
          ].map(([w, v]) => (
            <div key={w} className="flex items-center gap-6">
              <span className="slide-body slide-mono w-[230px]">{w}</span>
              <div className="h-[44px] rounded-xl bg-primary" style={{ width: `${(v as number) * 6}px`, minWidth: 14 }} />
              <span className="slide-body slide-mono text-muted-foreground">{v}%</span>
            </div>
          ))}
        </div>
        <p className="slide-body absolute bottom-0 right-0 max-w-[700px] text-right text-muted-foreground">
          Repeat this thousands of times → essays, code, answers.
          <br />
          <span className="hl font-bold">Your prompt sets the context it predicts from.</span>
        </p>
      </SlideLayout>
    ),
  },
  {
    title: "Benefits & use cases",
    notes:
      "اربط كل مجال بتراك الطلاب (Web, Mobile, Data, UI/UX...). اسأل: إزاي ممكن تستخدمه في التراك بتاعك؟ الهدف تخليهم يحسوا إن ده مهارة سوق عمل.",
    render: (p) => (
      <SlideLayout section="Why it matters" page={p}>
        <Title kicker="Benefits & practical use cases">Every field. Every role.</Title>
        <div className="rise grid grid-cols-4 gap-7">
          {[
            ["Software", "Generate, explain, debug and test code"],
            ["Education", "Personal tutor, quizzes, summaries"],
            ["Marketing", "Copy, campaigns, social content"],
            ["Design", "Images, mockups, brand ideas"],
            ["Healthcare", "Medical notes, research support"],
            ["HR", "Job posts, CV screening, interviews"],
            ["Data", "SQL, analysis, insights from reports"],
            ["Freelancing", "Proposals, client comms, faster delivery"],
          ].map(([t, d]) => (
            <Card key={t} className="min-h-[230px] p-8">
              <div className="mb-5 h-[10px] w-[60px] rounded bg-primary" />
              <div className="slide-body font-bold">{t}</div>
              <div className="slide-caption mt-3 text-muted-foreground">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Using AI responsibly",
    notes:
      "نقطة مهمة جداً للطلاب في ITI: استخدم الـ AI عشان تتعلم مش عشان تهرب من التعلم. لو بتسلّم assignment بالـ AI إنت بتضيّع فرصتك. في الشغل: اتأكد إن مسموح، وراجع كل حاجة.",
    render: (p) => (
      <SlideLayout section="Mindset" page={p}>
        <Title kicker="Learn with AI — don't let AI learn for you">How to use AI tools responsibly</Title>
        <div className="rise grid grid-cols-2 gap-10">
          <Card>
            <Tag>As a student / learner</Tag>
            <ul className="slide-body mt-8 space-y-5">
              <li><span className="font-bold text-good">✓</span> Explanations, self-testing, research</li>
              <li><span className="font-bold text-primary">✕</span> Assignments & topics you're still learning</li>
              <li><span className="font-bold text-good">✓</span> Build skills that work with <i>and</i> without AI</li>
            </ul>
          </Card>
          <Card>
            <Tag>In a job / freelancing</Tag>
            <ul className="slide-body mt-8 space-y-5">
              <li><span className="font-bold text-good">✓</span> Check which tools are permitted</li>
              <li><span className="font-bold text-good">✓</span> Boost productivity — review everything</li>
              <li><span className="font-bold text-primary">✕</span> Rely on AI for tasks you know nothing about</li>
            </ul>
          </Card>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Part 2 — Key terminology",
    notes: "انتقال: هنتعلم لغة الـ AI.",
    render: (p) => SectionSlide(p, "02", "Speak the language", "The terms you'll hear in every AI conversation."),
  },
  {
    title: "LLM, Prompt, Completion, Tokens",
    notes:
      "LLM = نموذج اتدرّب على كمية نصوص ضخمة. Prompt = اللي إنت بتكتبه. Completion = رد النموذج. Token = وحدة النص (حوالي ¾ كلمة إنجليزي). 1000 توكن ≈ 750 كلمة. الأسعار وحدود المحادثة بتتحسب بالتوكن. العربي غالباً بياخد توكنز أكتر.",
    render: (p) => (
      <SlideLayout section="Core terms" page={p}>
        <Title>The four words you need first</Title>
        <div className="rise grid grid-cols-2 gap-8">
          {[
            ["LLM", "Large Language Model — trained on massive text to understand and generate human-like language."],
            ["Prompt", "The input you give the model to guide what it generates."],
            ["Completion", "The model's output — its attempt to answer or continue your prompt."],
            ["Token", "The unit models read & bill by. ≈ ¾ of an English word. 1,000 tokens ≈ 750 words."],
          ].map(([t, d]) => (
            <Card key={t} className="min-h-[250px]">
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body mt-4">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "AI terms by example",
    notes: "طبّق كل مصطلح على المثال. عدد التوكنز تقريبي وبيختلف حسب النموذج.",
    render: (p) => (
      <SlideLayout section={"Core terms"} page={p}>
        <Title kicker={"See them in action"}>{"AI terms by example"}</Title>
        <div className="rise grid grid-cols-2 gap-8">
          {[["LLM", "Trained on massive text for language tasks: chatting, summarizing, translating. e.g. GPT-4, Llama, Claude."], ["Prompt", "“Write a bedtime story about a robot and a cat.”"], ["Completion", "“Once upon a time, a robot named Zeno found a lost cat in a scrapyard…”"], ["Tokens", "“ChatGPT is smart” ≈ 4 tokens. Most English words ≈ 1–2 tokens."]].map(([t, d]) => (
            <Card key={t} className="min-h-[260px]">
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body mt-4">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Tokens in action",
    notes:
      "وضّح بالمثال إن الكلمة ممكن تتقسم لأكتر من توكن. ليه ده يهمّك؟ 1) الـ context window محدودة بالتوكنز 2) التكلفة في الـ API 3) النموذج ممكن يغلط في عدّ الحروف لأنه مش شايف حروف أصلاً. جرّب معاهم platform.openai.com/tokenizer.",
    render: (p) => (
      <SlideLayout section="Tokens" page={p}>
        <Title kicker="How the model actually sees text">Tokens in action</Title>
        <div className="slide-mono slide-subtitle flex flex-wrap gap-3">
          {["Prompt", " engineer", "ing", " is", " a", " super", "power", "!"].map((t, i) => (
            <span
              key={i}
              className={`rounded-xl px-4 py-3 ${["bg-primary text-primary-foreground", "bg-primary-soft text-primary-deep", "bg-ink text-ink-foreground"][i % 3]}`}
            >
              {t.replace(" ", "·")}
            </span>
          ))}
        </div>
        <p className="slide-caption mt-5 text-muted-foreground">8 tokens · 32 characters · 5 words · Try it:{" "}
          <Ext href="https://platform.openai.com/tokenizer">OpenAI Tokenizer</Ext>
        </p>
        <div className="rise mt-16 grid grid-cols-3 gap-8">
          {[
            ["Context window", "How much the model can “remember” in one conversation is measured in tokens."],
            ["Cost", "APIs charge per input + output token."],
            ["Quirks", "Models see tokens, not letters — so counting characters can trip them up."],
          ].map(([t, d]) => (
            <Card key={t}>
              <div className="slide-body font-bold">{t}</div>
              <div className="slide-caption mt-3 text-muted-foreground">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Emerging technologies",
    notes:
      "Multimodal: بيفهم صور وصوت وفيديو مش نص بس (صوّر مسألة وابعتها). RAG: بنديله مستنداتنا عشان يجاوب منها بدل ما يألّف — زي امتحان open book. Fine-tuning: بنكمّل تدريبه على بيانات متخصصة — زي موظف بتديله تدريب في شركتك.",
    render: (p) => (
      <SlideLayout section="Emerging technologies · awareness" page={p}>
        <Title>Beyond text chat</Title>
        <div className="rise grid grid-cols-3 gap-8">
          {[
            ["Multi-modal models", "Understand and generate text, images, audio and video together.", "Snap a photo of a bug → get the fix"],
            ["RAG", "Retrieval-Augmented Generation: fetch your documents first, then answer from them.", "An open-book exam — fewer hallucinations"],
            ["Fine-tuning", "Further train a model on specialised data to adapt its style or domain.", "Onboarding an employee to your company"],
          ].map(([t, d, a]) => (
            <Card key={t} className="flex min-h-[560px] flex-col">
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body mt-6 flex-1">{d}</div>
              <div className="slide-caption rounded-2xl bg-primary-soft p-5 text-primary-deep">
                <b>Analogy:</b> {a}
              </div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Reasoning models & AI agents",
    notes:
      "Reasoning models (زي o-series و DeepSeek R1 و Gemini Thinking) بتفكر خطوة بخطوة قبل ما ترد — أبطأ بس أدق في الرياضيات والبرمجة. AI Agents: مش بس بيرد، ده بينفّذ: يخطط، يستخدم أدوات (بحث، كود، إيميل)، ويكرر لحد ما يخلص المهمة. للتوعية فقط.",
    render: (p) => (
      <SlideLayout section="Emerging technologies · awareness" page={p}>
        <div className="grid h-full grid-cols-2 gap-14">
          <div>
            <Title kicker="Think before answering">Reasoning models</Title>
            <p className="slide-body">
              Spend extra “thinking” steps before replying. Slower, but much stronger at maths, logic, coding and
              planning.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Tag><Linked>OpenAI o-series</Linked></Tag>
              <Tag><Linked>DeepSeek-R1</Linked></Tag>
              <Tag><Linked>Gemini Thinking</Linked></Tag>
              <Tag><Linked>Claude extended thinking</Linked></Tag>
            </div>
          </div>
          <div>
            <Title kicker="From answering to acting">AI agents</Title>
            <div className="rise space-y-4">
              {["Goal", "Plan", "Use tools", "Observe", "Repeat → Done"].map((s, i) => (
                <div key={s} className="flex items-center gap-6">
                  <span className="slide-body slide-mono flex h-[64px] w-[64px] items-center justify-center rounded-full bg-primary text-primary-foreground">
                    {i + 1}
                  </span>
                  <span className="slide-body font-semibold">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Part 3 — Models & tools",
    notes: "انتقال للأدوات.",
    render: (p) => SectionSlide(p, "03", "Models & tools", "Know the landscape — pick the right tool for the job."),
  },
  {
    title: "Chat-based AI tools",
    notes:
      "مش لازم أداة واحدة. كل أداة ليها نقطة قوة. شجّعهم يجربوا نفس الـ prompt على 2–3 أدوات ويقارنوا. الأدوات بتتطور كل شهر، فالمهارة الحقيقية هي الـ prompting مش حفظ أداة.",
    render: (p) => (
      <SlideLayout section="The landscape" page={p}>
        <Title kicker="Same prompt, different strengths">Top chat-based AI tools</Title>
        <div className="rise grid grid-cols-4 gap-6">
          {[
            ["ChatGPT", "OpenAI", "All-rounder, study mode, images, voice"],
            ["Gemini", "Google", "Google ecosystem, long context, video"],
            ["Claude", "Anthropic", "Writing, long documents, coding"],
            ["Copilot", "Microsoft", "Office 365, Windows, web search"],
            ["DeepSeek", "DeepSeek", "Open-weight, strong reasoning"],
            ["Qwen", "Alibaba", "Open-weight, multilingual"],
            ["Meta AI", "Meta", "WhatsApp, Instagram, Llama models"],
            ["Grok", "xAI", "Real-time X (Twitter) data"],
          ].map(([t, c, d]) => (
            <Card key={t} className="min-h-[250px] p-8">
              <div className="slide-subtitle"><Linked>{t}</Linked></div>
              <div className="slide-caption slide-mono mt-1 text-primary">{c}</div>
              <div className="slide-caption mt-4 text-muted-foreground">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Specialised GenAI tools",
    notes:
      "Pika بيعمل فيديو من نص (Sora اتقفل في 2026). وفي أدوات متخصصة لكل نوع محتوى. اعرض demo سريع لو الوقت يسمح (مثلاً NotebookLM على PDF المحاضرة نفسها).",
    render: (p) => (
      <SlideLayout section="Beyond chat" page={p}>
        <Title>Specialised tools by output</Title>
        <div className="rise grid grid-cols-4 gap-6">
          {[
            ["Images", ["GPT Image", "Midjourney", "Imagen", "Firefly"]],
            ["Video", ["Pika", "Veo", "Runway", "Kling"]],
            ["Code", ["GitHub Copilot", "Cursor", "Claude Code", "Lovable"]],
            ["Research", ["Perplexity", "NotebookLM", "Deep Research", "Elicit"]],
          ].map(([t, items]) => (
            <Card key={t as string} className="min-h-[560px]">
              <div className="slide-subtitle text-primary">{t as string}</div>
              <ul className="slide-body mt-8 space-y-5">
                {(items as string[]).map((i) => (
                  <li key={i} className="border-b border-border pb-4">
                    <Linked>{i}</Linked>
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "ChatGPT Study mode",
    notes:
      "Study mode في ChatGPT بدل ما يديك الإجابة على طول، بيسألك أسئلة ويرشدك خطوة بخطوة زي المدرس الخصوصي. ده الاستخدام المثالي للطالب. البدائل: Guided Learning في Gemini، و Learning mode في Claude. اعمل demo لايف لو أمكن.",
    render: (p) => (
      <SlideLayout section="For learners" page={p}>
        <div className="grid h-full grid-cols-[1fr_820px] gap-16">
          <div>
            <Title kicker="Your personal tutor"><Ext href="https://chatgpt.com">ChatGPT</Ext> “Study & Learn” mode</Title>
            <p className="slide-body-lg">
              Instead of handing you the answer, it <span className="hl font-bold">asks questions</span>, gives hints
              and checks your understanding step by step.
            </p>
            <div className="slide-body mt-10 text-muted-foreground">Alternatives</div>
            <div className="mt-4 flex flex-wrap gap-3">
              <Tag><Linked>Gemini · Guided Learning</Linked></Tag>
              <Tag><Linked>Claude · Learning mode</Linked></Tag>
              <Tag><Linked>DeepSeek</Linked></Tag>
            </div>
          </div>
          <div className="slide-card space-y-6 p-10">
            <div className="slide-caption ml-auto w-fit max-w-[600px] rounded-3xl bg-primary px-7 py-5 text-primary-foreground">
              Explain recursion to me.
            </div>
            <div className="slide-caption max-w-[640px] rounded-3xl bg-muted px-7 py-5">
              Sure! First — have you ever stood between two mirrors? What did you see?
            </div>
            <div className="slide-caption ml-auto w-fit max-w-[600px] rounded-3xl bg-primary px-7 py-5 text-primary-foreground">
              Lots of copies of myself, getting smaller.
            </div>
            <div className="slide-caption max-w-[640px] rounded-3xl bg-muted px-7 py-5">
              Exactly. Now, what do you think makes it <b>stop</b>? That's the idea of a “base case”…
            </div>
          </div>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Capabilities",
    notes: "عدّي عليهم بسرعة، واطلب من كل طالب يختار قدرة ويقول هيستخدمها في إيه.",
    render: (p) => (
      <SlideLayout section="What can it do?" page={p}>
        <Title>AI tool capabilities</Title>
        <div className="rise grid grid-cols-4 gap-6">
          {[
            "Text generation",
            "Conversational AI",
            "Sentiment analysis",
            "Translation",
            "Question answering",
            "Content creation",
            "Text classification",
            "Code generation",
          ].map((t, i) => (
            <div key={t} className={`rounded-[28px] p-8 ${i % 3 === 0 ? "bg-primary text-primary-foreground" : "slide-card"}`}>
              <div className="slide-mono slide-caption opacity-70">{String(i + 1).padStart(2, "0")}</div>
              <div className="slide-body mt-12 font-bold">{t}</div>
            </div>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Part 4 — Prompt engineering",
    notes: "انتقال لأهم جزء: الـ Prompt Engineering.",
    render: (p) => SectionSlide(p, "04", "Prompt engineering", "The art and science of talking to AI."),
  },
  {
    title: "What is prompt engineering?",
    notes:
      "قاعدة Garbage in, garbage out. جودة الإجابة = جودة السؤال. العناصر الأساسية: الوضوح، السياق، والإبداع. التحدي: توازن بين إنك تكون محدد جداً وإنك تسيب مساحة.",
    render: (p) => (
      <SlideLayout section="Prompt engineering" page={p}>
        <Title kicker="Definition">The art & science of crafting inputs</Title>
        <p className="slide-body-lg max-w-[1500px]">
          Prompt engineering is structuring instructions so an AI model produces the{" "}
          <span className="hl font-bold">accurate, relevant and useful</span> output you actually want.
        </p>
        <div className="rise mt-14 grid grid-cols-3 gap-8">
          {[
            ["Clarity", "Clear, concise instructions"],
            ["Context", "Relevant background information"],
            ["Creativity", "Prompts that unlock insight"],
          ].map(([t, d]) => (
            <Card key={t}>
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body mt-3 text-muted-foreground">{d}</div>
            </Card>
          ))}
        </div>
        <div className="slide-subtitle slide-mono absolute bottom-0 left-0">
          Garbage in → <span className="hl">garbage out</span>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Why prompt engineering matters",
    notes: "وضّح ليه المهارة مهمة وإيه تحدياتها.",
    render: (p) => (
      <SlideLayout section={"Prompt engineering"} page={p}>
        <Title kicker={"The human touch"}>{"Why it matters"}</Title>
        <div className="grid grid-cols-2 gap-10">
          <Card className="min-h-[460px]">
            <Tag>Why it matters</Tag>
            <ul className="slide-body mt-8 list-disc space-y-6 pl-7">
              <li>The quality of the prompt directly influences the response.</li>
              <li>Good prompts lead to more accurate, relevant and useful outputs.</li>
              <li>A crucial skill for working effectively with language models.</li>
            </ul>
          </Card>
          <Card className="min-h-[460px]">
            <Tag>Challenges</Tag>
            <ul className="slide-body mt-8 list-disc space-y-6 pl-7">
              <li>Balancing specificity and openness in prompts.</li>
              <li>Avoiding biases.</li>
              <li>Ensuring ethical AI interactions.</li>
            </ul>
          </Card>
        </div>
        <p className="slide-body-lg mt-10 border-l-8 border-primary pl-6">It's the human touch that powers Generative AI success.</p>
      </SlideLayout>
    ),
  },
  {
    title: "Elements of a prompt",
    notes:
      "فكّك الـ prompt قدامهم بالألوان: Instruction = المطلوب، Context = الخلفية، Input = البيانات، Output indicator = شكل الناتج. مش لازم كلهم في كل prompt، بس كل ما تزوّد كل ما الناتج يتحسن.",
    render: (p) => (
      <SlideLayout section="Anatomy" page={p}>
        <Title>The 4 elements of a prompt</Title>
        <div className="grid grid-cols-[1fr_640px] gap-12">
          <div className="slide-prompt slide-body p-12 leading-[1.6]">
            <span className="rounded bg-primary px-2">Summarise the customer reviews below</span>{" "}
            <span className="underline decoration-primary decoration-4 underline-offset-8">
              for our product team, who want to know what to fix next.
            </span>
            <br />
            <span className="opacity-70">### Reviews: “Battery dies fast…” “Love the camera…”</span>
            <br />
            <span className="italic text-primary">Return a table: Issue | Frequency | Priority.</span>
          </div>
          <div className="rise space-y-6">
            {[
              ["Instruction", "The task to perform"],
              ["Context", "Background that steers the answer"],
              ["Input data", "The content to work on"],
              ["Output indicator", "Format & type of the result"],
            ].map(([t, d]) => (
              <div key={t} className="border-l-[6px] border-primary pl-6">
                <div className="slide-body font-bold">{t}</div>
                <div className="slide-caption text-muted-foreground">{d}</div>
              </div>
            ))}
          </div>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Sample prompt",
    notes: "اطلب منهم يحددوا كل عنصر قبل ما تشرحه.",
    render: (p) => (
      <SlideLayout section={"Anatomy"} page={p}>
        <Title kicker={"All four elements together"}>{"A complete sample prompt"}</Title>
        <Prompt>
          {"Instruction: Summarize the article."}<br />
          {"Context: The article is from a scientific journal and discusses the latest advancements in renewable energy technology."}<br />
          {"Input data: [Insert link to or text of the article here]"}<br />
          {"Output indicator: Provide a concise summary in bullet points, focusing on key findings and technological innovations."}
        </Prompt>
      </SlideLayout>
    ),
  },
  {
    title: "Bad vs good prompt",
    notes:
      "اقرا الـ prompt الوحش واسألهم: النموذج يعرف إيه عنك؟ ولا حاجة. بعدين الـ prompt الكويس. الفرق: دور، جمهور، مدة، شكل، قيود. اطلب منهم يجربوها لايف.",
    render: (p) => (
      <SlideLayout section="Before → after" page={p}>
        <Title>Same need. Different results.</Title>
        <div className="rise grid grid-cols-2 gap-10">
          <div>
            <div className="slide-body mb-5 font-bold text-muted-foreground">✕ Vague</div>
            <Prompt label="BAD">Make me a study plan for JavaScript.</Prompt>
          </div>
          <div>
            <div className="slide-body mb-5 font-bold text-primary">✓ Engineered</div>
            <Prompt label="GOOD">
              Act as a senior JavaScript mentor. I'm an ITI trainee who knows HTML/CSS but not JS. Create a{" "}
              <b>4-week plan</b>, 2 hours/day, focused on DOM & async. Format as a table: Week | Topics | Mini-project.
              End with 3 resources.
            </Prompt>
          </div>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Zero-shot vs few-shot",
    notes:
      "Zero-shot: بتطلب من غير أمثلة، والنموذج يعتمد على معرفته العامة. Few-shot: بتديله 2–3 أمثلة عشان يفهم الشكل أو الأسلوب. مفيد في التصنيف وتحليل المشاعر أو لو عاوز format معين.",
    render: (p) => (
      <SlideLayout section="Techniques" page={p}>
        <div className="grid h-full grid-cols-2 gap-12">
          <div>
            <Title kicker="Technique 1">Zero-shot</Title>
            <p className="slide-body mb-8">No examples — the model relies on what it already knows.</p>
            <Prompt>
              Translate 'Hello, how are you?' into French.
              <br />
              <br />
              Summarize this article in 3 bullet points.
            </Prompt>
          </div>
          <div>
            <Title kicker="Technique 2">Few-shot</Title>
            <p className="slide-body mb-8">Show a few examples so it learns the format or pattern.</p>
            <Prompt>
              “Great service!” → Positive
              <br />
              “Order arrived broken.” → Negative
              <br />
              “It's okay, I guess.” → Neutral
              <br />
              “Fast delivery, will buy again!” → <span className="text-primary">?</span>
            </Prompt>
          </div>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "When to use zero-shot",
    notes: "كمان مثال: Assess the impact of social media on teenage mental health.",
    render: (p) => (
      <SlideLayout section={"Techniques · Zero-shot"} page={p}>
        <Title kicker={"No examples needed"}>{"When to use zero-shot"}</Title>
        <div className="rise grid grid-cols-2 gap-8">
          {[["Simple tasks", "Summarizing, translating, short descriptions. “Translate this sentence to Spanish.”"], ["No examples ready", "Quick tasks without time to design examples. “Write a tweet about climate change.”"], ["Testing understanding", "Explore new or broad tasks. “Suggest a birthday gift for a 10-year-old who loves science.”"], ["First drafts", "Brainstorming and rough content. “Create a story plot for a sci-fi movie.”"]].map(([t, d]) => (
            <Card key={t} className="min-h-[250px]">
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body mt-4">{d}</div>
            </Card>
          ))}
        </div>
        <p className="slide-body mt-7 text-muted-foreground">More: “Assess the impact of social media on teenage mental health.”</p>
      </SlideLayout>
    ),
  },
  {
    title: "When to use few-shot",
    notes: "الأمثلة بتعلّم النموذج الشكل المطلوب قبل المهمة الجديدة.",
    render: (p) => (
      <SlideLayout section={"Techniques · Few-shot"} page={p}>
        <Title kicker={"Learn from examples"}>{"When to use few-shot"}</Title>
        <div className="rise grid grid-cols-2 gap-8">
          {[["How it works", "Give the model a limited number of examples to learn from before it responds to a new task."], ["Why it helps", "The model better understands the context and the format of the desired output."], ["When context matters", "Useful when a bit of context greatly improves performance."], ["Specialised tasks", "Sentiment analysis, categorization, or when a specific output format is required."]].map(([t, d]) => (
            <Card key={t} className="min-h-[260px]">
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body mt-4">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Few-shot — customer support",
    notes: "اعرض الـ prompt الأول واسألهم يتوقعوا الرد.",
    render: (p) => (
      <SlideLayout section={"Techniques · Few-shot"} page={p}>
        <Title kicker={"Example"}>{"Polite customer replies"}</Title>
        <div className="rise grid grid-cols-2 gap-10">
          <div>
            <div className="slide-body mb-5 font-bold text-primary">{"Prompt"}</div>
            <Prompt>
              {"Convert the following phrases into polite customer replies:"}<br />
              {"Customer: “Your service was bad.” → Reply: “We're really sorry to hear that. We'll do our best to improve!”"}<br />
              {"Customer: “I got the wrong item.” → Reply: “Apologies for the mix-up! We'll fix this right away.”"}<br />
              {"Now try this one: Customer: “My delivery is late.”"}
            </Prompt>
          </div>
          <div>
            <div className="slide-body mb-5 font-bold text-primary">{"Output"}</div>
            <Prompt>
              {"“We're very sorry for the delay. We're checking on it now and will update you shortly!”"}
            </Prompt>
          </div>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Few-shot — real example",
    notes: "مثال من الـ PDF: توليد أسئلة إنترفيو بأسلوب الأمثلة. وضّح إن الأمثلة حددت النوع (Technical/Behavioral) والشكل.",
    render: (p) => (
      <SlideLayout section="Techniques · Few-shot" page={p}>
        <Title kicker="Example">Generating interview questions</Title>
        <Prompt>
          Generate interview questions for a [Software Developer] role with an emphasis on [backend development].
          <br />
          <br />
          Example 1: 'Can you explain the difference between REST and SOAP APIs?' — <b>Technical</b>
          <br />
          Example 2: 'Describe a situation where you had to optimize a slow database query.' — <b>Behavioral</b>
          <br />
          <br />
          Now create questions related to [design patterns] and [database optimization] for the role.
        </Prompt>
      </SlideLayout>
    ),
  },
  {
    title: "Few-shot — sample output",
    notes: "عينة من الناتج المتوقع للـ prompt اللي فات.",
    render: (p) => (
      <SlideLayout section={"Techniques · Few-shot"} page={p}>
        <Title kicker={"Sample output"}>{"The questions you get back"}</Title>
        <div className="rise grid grid-cols-3 gap-8">
          {[["Design patterns", "Which pattern would you use for logging in a backend app, and why? Singleton vs Factory: what's the difference? When would you choose the Repository pattern?"], ["Database optimization", "How do you find and fix a slow SQL query in production? When do too many indexes become a problem? How do you handle large datasets (pagination, batching)?"], ["Behavioral", "Describe refactoring backend code to use a design pattern. Tell us about a database performance issue affecting users. Have you disagreed with a teammate about a pattern?"]].map(([t, d]) => (
            <Card key={t} className="min-h-[560px]">
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body mt-4">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Chain of Thought",
    notes:
      "CoT: بنخلي النموذج 'يفكر بصوت عالي' خطوة بخطوة. مفيد في الرياضيات والمنطق والتخطيط. أبسط شكل: أضف 'Let's think step by step'. الـ Reasoning models بتعمل ده تلقائي.",
    render: (p) => (
      <SlideLayout section="Techniques" page={p}>
        <Title kicker="Technique 3 · CoT">Chain of Thought</Title>
        <div className="grid grid-cols-[1fr_1fr] gap-12">
          <div>
            <p className="slide-body-lg">
              Lead the model through <span className="hl font-bold">step-by-step reasoning</span> — make it “think
              aloud”.
            </p>
            <p className="slide-body mt-6 text-muted-foreground">Best for maths, logic puzzles and detailed planning.</p>
            <div className="slide-subtitle slide-mono mt-12 text-primary">“Let's think step by step.”</div>
          </div>
          <Prompt>
            Outline the steps to increase sales of a new smartphone.
            <br />→ Begin by identifying the target market.
            <br />→ Then think about key features that appeal to it.
            <br />→ Next, consider effective marketing strategies.
            <br />→ Finally, detail sales channels and promotions.
          </Prompt>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Chain of Thought — template",
    notes: "خلي كل طالب يملى القالب بمشكلة من التراك بتاعه.",
    render: (p) => (
      <SlideLayout section={"Techniques · CoT"} page={p}>
        <Title kicker={"Reusable prompt"}>{"Chain of Thought template"}</Title>
        <Prompt label="TEMPLATE">
          {"Explain how you would solve [describe the problem or question]."}<br />
          {"Start by considering [initial step or factor],"}<br />
          {"then think about [next step or factor],"}<br />
          {"and continue through each step until you reach a conclusion."}
        </Prompt>
        <p className="slide-body-lg mt-10">Useful when a solution needs <span className="hl font-bold">multiple steps or layers of reasoning</span>: maths, logic puzzles, detailed planning.</p>
      </SlideLayout>
    ),
  },
  {
    title: "RTF framework",
    notes:
      "RTF من أشهر وأبسط الأطر: Role (العب دور مين)، Task (المطلوب)، Format (شكل الناتج). نصيحة: ابدأ بيه دايماً لو مش عارف تكتب prompt.",
    render: (p) => (
      <SlideLayout section="Frameworks" page={p}>
        <Title kicker="Framework 1">RTF — Role · Task · Format</Title>
        <div className="rise mb-12 grid grid-cols-3 gap-8">
          {[
            ["R", "Role", "Who should the AI be?"],
            ["T", "Task", "What exactly should it do?"],
            ["F", "Format", "How should the output look?"],
          ].map(([l, t, d]) => (
            <div key={l} className="flex items-center gap-7">
              <span className="slide-title-lg flex h-[150px] w-[150px] shrink-0 items-center justify-center rounded-[32px] bg-primary text-primary-foreground">
                {l}
              </span>
              <div>
                <div className="slide-subtitle">{t}</div>
                <div className="slide-caption text-muted-foreground">{d}</div>
              </div>
            </div>
          ))}
        </div>
        <Prompt>
          <span className="text-primary">[R]</span> Act as a skilled Java developer.{" "}
          <span className="text-primary">[T]</span> Write a script that extracts data from CSV files and summarises it
          into a report. <span className="text-primary">[F]</span> Output a code snippet with comments explaining each
          step.
        </Prompt>
      </SlideLayout>
    ),
  },
  {
    title: "RTF — ideas and example",
    notes: "اطلب منهم يختاروا واحد من كل عمود ويكوّنوا prompt.",
    render: (p) => (
      <SlideLayout section={"Frameworks · RTF"} page={p}>
        <Title kicker={"Mix and match"}>{"Build your own RTF prompt"}</Title>
        <div className="rise grid grid-cols-3 gap-8">
          {[["Act as a [Role]", ["Teacher", "Scientist", "Software developer", "Project manager", "Journalist", "Financial analyst"]], ["Create a [Task]", ["Lesson plan", "Research paper", "Marketing strategy", "Piece of code", "Project timeline", "News article"]], ["Show as [Format]", ["Detailed outline", "Presentation slides", "Code snippet", "Gantt chart", "Step-by-step guide", "Financial report"]]].map(([t, items]) => (
            <Card key={t as string}>
              <div className="slide-body font-bold text-primary">{t as string}</div>
              <ul className="slide-caption mt-5 space-y-3">
                {(items as string[]).map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        <p className="slide-body mt-8 border-l-8 border-primary pl-6">Act as a history professor. Create a lecture on the causes of World War I. Show as a detailed outline.</p>
      </SlideLayout>
    ),
  },
  {
    title: "RISEN framework",
    notes:
      "RISEN للمهام المعقدة: Role، Instructions، Steps، End goal، Narrowing (القيود). مثالي لخطط البيزنس، الأبحاث، المقالات الطويلة.",
    render: (p) => (
      <SlideLayout section="Frameworks" page={p}>
        <Title kicker="Framework 2 · for complex tasks">RISEN</Title>
        <div className="rise mb-10 grid grid-cols-5 gap-5">
          {[
            ["R", "Role"],
            ["I", "Instructions"],
            ["S", "Steps"],
            ["E", "End goal"],
            ["N", "Narrowing"],
          ].map(([l, t]) => (
            <div key={l} className="rounded-[28px] bg-primary p-7 text-primary-foreground">
              <div className="slide-title">{l}</div>
              <div className="slide-body mt-2">{t}</div>
            </div>
          ))}
        </div>
        <Prompt>
          Act as a [Marketing Strategist]. Develop a [comprehensive marketing strategy] for a new eco-friendly household
          product. Begin by [identifying the target audience and their preferences], then [create a messaging strategy that
          aligns with their values]. Next, [choose the most effective channels], finally [outline a launch plan with a
          timeline and key activities]. Ensure it [focuses on eco-conscious consumers and emphasizes sustainability].
        </Prompt>
      </SlideLayout>
    ),
  },
  {
    title: "RISEN — template",
    notes: "مناسب للمهام متعددة المراحل زي المقالات والأبحاث وخطط البيزنس.",
    render: (p) => (
      <SlideLayout section={"Frameworks · RISEN"} page={p}>
        <Title kicker={"Reusable prompt"}>{"RISEN template"}</Title>
        <Prompt label="TEMPLATE">
          {"Role: [insert the role you want AI to take]"}<br />
          {"Main task: [insert the task you want AI to complete]"}<br />
          {"Steps to complete task: [insert a numbered list of steps]"}<br />
          {"Goal: [insert the goal of the output]"}<br />
          {"Constraints: [enter constraints]"}
        </Prompt>
        <p className="slide-body mt-10 text-muted-foreground">Breaks complex or constrained tasks into actionable parts: blog posts, research projects, business plans.</p>
      </SlideLayout>
    ),
  },
  {
    title: "RaR & Emotion prompting",
    notes:
      "RaR: اطلب منه يعيد صياغة سؤالك ويوسعه قبل ما يجاوب — بيقلل سوء الفهم. Emotion prompting: أبحاث لقت إن عبارات زي 'This is very important to my career' بتحسن النتائج شوية. خليها بنبرة خفيفة مع الطلاب.",
    render: (p) => (
      <SlideLayout section="Advanced techniques" page={p}>
        <div className="grid h-full grid-cols-2 gap-12">
          <div>
            <Title kicker="Technique 4">Rephrase & Respond</Title>
            <p className="slide-body mb-8">
              The model first rephrases & expands your question, then answers — closing the gap between how humans and
              LLMs read a request. Combine it with CoT.
            </p>
            <Prompt>{"{your question}"}<br />Rephrase and expand the question, then respond.</Prompt>
          </div>
          <div>
            <Title kicker="Technique 5">Emotion prompting</Title>
            <p className="slide-body mb-8">Emotional & motivational cues can nudge better results.</p>
            <div className="rise space-y-4">
              {[
                "Take a deep breath, let's think step by step.",
                "This is very important to my career.",
                "Are you absolutely certain? Review once more.",
              ].map((t) => (
                <div key={t} className="slide-caption slide-mono rounded-2xl bg-primary-soft p-6 text-primary-deep">
                  “{t}”
                </div>
              ))}
            </div>
          </div>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "How RaR works",
    notes: "ممكن تدمج RaR مع Chain of Thought لنتيجة أحسن.",
    render: (p) => (
      <SlideLayout section={"Advanced techniques · RaR"} page={p}>
        <Title kicker={"Two steps"}>{"Rephrase and Respond"}</Title>
        <div className="rise grid grid-cols-2 gap-8">
          {[["1 · Rephrase", "The LLM analyses the prompt and writes a paraphrased version: clarifying ambiguities, breaking down complex tasks, expanding implicit assumptions."], ["2 · Respond", "Using both the original and the rephrased prompt, the LLM generates a response."]].map(([t, d]) => (
            <Card key={t} className="min-h-[420px]">
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body-lg mt-4">{d}</div>
            </Card>
          ))}
        </div>
        <p className="slide-body mt-8 border-l-8 border-primary pl-6">Bridges the gap between how humans and LLMs understand information. Complements Chain of Thought.</p>
      </SlideLayout>
    ),
  },
  {
    title: "RaR — customer service",
    notes: "النموذج بيوضّح الطلب الأول قبل ما يحل المشكلة.",
    render: (p) => (
      <SlideLayout section={"Advanced techniques · RaR"} page={p}>
        <Title kicker={"Example"}>{"Clarify first, then answer"}</Title>
        <div className="rise grid grid-cols-3 gap-8">
          {[["User", "“I'm having trouble with my order.”"], ["AI · Rephrase", "“Could you clarify what part of your order is causing trouble? Is it the payment, shipping, or product issue?”"], ["AI · Respond", "“Once I know the issue, I can assist you further.”"]].map(([t, d]) => (
            <Card key={t} className="min-h-[420px]">
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body-lg mt-4">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "How emotion prompting works",
    notes: "مستوحى من دراسات نفسية. النتيجة مش مضمونة وبتختلف من نموذج للتاني.",
    render: (p) => (
      <SlideLayout section={"Advanced techniques · Emotion"} page={p}>
        <Title kicker={"Overview"}>{"Emotion prompting"}</Title>
        <div className="rise grid grid-cols-3 gap-8">
          {[["The technique", "Add emotional cues to the prompt, e.g. “This is very important to my career.”"], ["The idea", "Based on psychology studies on emotional stimuli: expectancy, confidence and social influence."], ["How to apply", "Append the cue to your prompt, then send it to the model."]].map(([t, d]) => (
            <Card key={t} className="min-h-[420px]">
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body-lg mt-4">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Emotion prompting — scenarios",
    notes: "قارنوا بين الردين: إيه اللي اتغير في النبرة؟",
    render: (p) => (
      <SlideLayout section={"Advanced techniques · Emotion"} page={p}>
        <Title kicker={"Without vs with"}>{"Same message, different tone"}</Title>
        <div className="rise grid grid-cols-2 gap-10">
          {[["Customer complaint — “The product I received is broken.”", "I apologize for the inconvenience. Please provide your order number for a replacement.", "I'm really sorry to hear that! I can imagine how frustrating that must be. Let me help you get a replacement as quickly as possible. Could you share your order number?"], ["Stress — “I have so many tasks to do, and I feel overwhelmed.”", "Please make a list and start with the most important tasks.", "I completely understand how overwhelming it can feel! Take a deep breath — let's break it down into smaller steps. I'm here to help you prioritize!"]].map(([t, a, b]) => (
            <Card key={t} className="min-h-[560px]">
              <div className="slide-body font-bold">{t}</div>
              <div className="slide-caption mt-8 text-muted-foreground">Without emotion prompting</div>
              <p className="slide-body mt-2">“{a}”</p>
              <div className="slide-caption mt-8 font-bold text-primary">With emotion prompting</div>
              <p className="slide-body mt-2">“{b}”</p>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Emotional & motivational language",
    notes: "أمثلة من الـ PDF. جربوها وقارنوا بنفسكم.",
    render: (p) => (
      <SlideLayout section={"Advanced techniques · Emotion"} page={p}>
        <Title kicker={"Phrases to try"}>{"Motivational cues"}</Title>
        <div className="rise space-y-6">
          {["Take a deep breath, let's think step by step.", "This is very important for my career.", "I'll generously reward you with a $20 tip.", "Are you absolutely certain? Is this your definitive answer? It could be beneficial to review once more.", "Embrace your work with pride and exert your utmost effort. Have faith in your capabilities and aim for excellence."].map((t) => (
            <div key={t} className="slide-body slide-mono rounded-2xl bg-primary-soft p-6 text-primary-deep">
              “{t}”
            </div>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Prompting tips",
    notes: "دي الـ cheatsheet. اقترح عليهم يصوّروها. أهم 3: كن محدد، أعط أمثلة، وكرر وحسّن.",
    render: (p) => (
      <SlideLayout section="Cheatsheet" page={p}>
        <Title>10 prompting tips</Title>
        <div className="rise grid grid-cols-2 gap-x-14 gap-y-6">
          {[
            "Use the latest model",
            "Instructions first; separate with ### or \"\"\"",
            "Be specific: context, length, format, style",
            "Cut “fluffy”, imprecise descriptions",
            "Give relevant context",
            "Show the output format through examples",
            "Provide sample answers (few-shot)",
            "Iterate and refine — it's a conversation",
            "Say what TO do, not only what not to do",
            "For code, use leading words (e.g. “import”)",
          ].map((t, i) => (
            <div key={t} className="flex items-baseline gap-6 border-b border-border pb-5">
              <span className="slide-body slide-mono font-bold text-primary">{String(i + 1).padStart(2, "0")}</span>
              <span className="slide-body">{t}</span>
            </div>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Prompting resources",
    notes: "شجعهم يرجعوا للمصادر دي بعد المحاضرة.",
    render: (p) => (
      <SlideLayout section={"Cheatsheet"} page={p}>
        <Title kicker={"Keep learning"}>{"Resources & examples"}</Title>
        <div className="rise space-y-7">
          {[["Prompting Guide", "https://www.promptingguide.ai/"], ["What is a prompt?", "https://llmnanban.akmmusai.pro/Introductory/What-is-a-prompt/"], ["OpenAI best practices", "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-openai-api"]].map(([t, u]) => (
            <div key={u} className="border-l-[6px] border-primary pl-6">
              <div className="slide-body font-bold">{t}</div>
              <a href={u} target="_blank" rel="noreferrer" className="slide-caption slide-mono break-all text-primary">{u}</a>
            </div>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Prompting is iterative",
    notes: "أول إجابة نادراً ما تكون الأحسن. المحادثة دي عملية تكرار: اكتب، اقرا، حسّن، كرر. استخدم follow-ups زي 'make it shorter' أو 'add examples'.",
    render: (p) => (
      <SlideLayout tone="ink" section="Mindset" page={p}>
        <div className="flex h-full flex-col justify-center">
          <h2 className="slide-title-lg">
            Your first prompt is a <span className="text-primary">draft</span>.
          </h2>
          <div className="rise mt-16 flex items-center gap-6">
            {["Write", "Read output", "Refine", "Repeat"].map((s, i) => (
              <div key={s} className="flex items-center gap-6">
                <span className="slide-subtitle rounded-full border-4 border-primary px-10 py-5">{s}</span>
                {i < 3 && <span className="slide-subtitle text-primary">→</span>}
              </div>
            ))}
          </div>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Part 5 — Real world",
    notes: "انتقال: إزاي الـ GenAI بيتحول لمنتجات حقيقية.",
    render: (p) => SectionSlide(p, "05", "GenAI in the real world", "Startups, products — and your own projects."),
  },
  {
    title: "GenAI startups & products",
    notes:
      "أمثلة لشركات حقيقية بنت منتجات على الـ GenAI، منها شركات عربية زي Velents. الرسالة: إنتوا كمان تقدروا تبنوا مشاريع تخرج على نفس الفكرة.",
    render: (p) => (
      <SlideLayout section="Real products" page={p}>
        <Title kicker="Built on GenAI">Startups & real products</Title>
        <div className="rise grid grid-cols-3 gap-7">
          {[
            ["Loop-x", "AI agents for different roles", "loop-x.co"],
            ["Gemelo AI", "AI-twin video creator", "gemelo.ai"],
            ["Alex (Apriora)", "AI recruitment interviews", "alex.com"],
            ["Velents", "AI hiring & interviews", "velents.ai"],
            ["Nancy AI", "AI interviewer & assessments", "nancy-ai.com"],
            ["Mariana AI", "AI for medical documentation", "marianaai.com"],
          ].map(([t, d, u]) => (
            <Card key={t} className="min-h-[240px]">
              <div className="slide-subtitle"><Linked>{t}</Linked></div>
              <div className="slide-body mt-3 text-muted-foreground">{d}</div>
              <div className="slide-caption slide-mono mt-5 text-primary">
                <Ext href={LINKS[t]}>{u}</Ext>
              </div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "GenAI freelancing jobs",
    notes: "أمثلة لعناوين شغل من الـ PDF. اسألهم: محتاجين تتعلموا إيه عشان تقدموا عليها؟",
    render: (p) => (
      <SlideLayout section={"Real opportunities"} page={p}>
        <Title kicker={"Sample job posts"}>{"GenAI freelancing jobs"}</Title>
        <div className="rise grid grid-cols-[1fr_520px] gap-10">
          <Card>
            <Tag><Linked>Upwork</Linked></Tag>
            <ul className="slide-caption mt-8 list-disc space-y-3 pl-7">
              <li>AI image generation and deepfake model creation</li>
              <li>AI developer (RAG + LLM) + full stack</li>
              <li>Next.js developer for SaaS integration with AI features</li>
              <li>Developers for 5 AI agents</li>
              <li>AI engineer for a medical RAG-based chatbot</li>
              <li>GenAI engineer for modules of an astrology app</li>
              <li>Create an AI agent using OpenAI, Google AI API or CrewAI</li>
              <li>Full-stack developer with AI experience (Replit preferred)</li>
              <li>AI agents for data analysis and digital advertising</li>
              <li>Web app development with AI for Meta Ads management</li>
            </ul>
          </Card>
          <Card>
            <Tag>Khamsat & Mostaql</Tag>
            <ul className="slide-body mt-8 space-y-6">
              <li><Linked>Khamsat</Linked> — Gen AI services</li>
              <li><Linked>Mostaql</Linked> — Gen AI projects</li>
            </ul>
          </Card>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Part 6 — Limits & safety",
    notes: "انتقال: الجزء الأخير ومهم جداً.",
    render: (p) => SectionSlide(p, "06", "Limits, security & privacy", "Powerful tools need careful hands."),
  },
  {
    title: "AI limitations",
    notes:
      "Hallucination: بيألف معلومات بثقة (مراجع ودوال مش موجودة). Knowledge cutoff: معرفته واقفة عند تاريخ. Bias: بيعكس تحيزات بيانات التدريب. Context limits: بينسى في المحادثات الطويلة. الحل: تحقق دايماً.",
    render: (p) => (
      <SlideLayout section="Know the limits" page={p}>
        <Title kicker="Confident ≠ correct">AI tools limitations</Title>
        <div className="rise grid grid-cols-3 gap-7">
          {[
            ["Hallucinations", "Invents facts, sources or functions — confidently."],
            ["Knowledge cutoff", "Training data stops at a date unless it searches the web."],
            ["Bias", "Reflects the biases in its training data."],
            ["Context limits", "Long chats lose earlier details."],
            ["Weak spots", "Exact counting, precise maths, niche or local facts."],
            ["No accountability", "You own the result — not the tool."],
          ].map(([t, d]) => (
            <Card key={t} className="min-h-[230px]">
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body mt-3">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Security & data privacy",
    notes:
      "قاعدة ذهبية: متكتبش في الـ AI حاجة مش هتحب تشوفها منشورة. أمثلة: API keys، باسوردات، بيانات عملاء، كود سري للشركة. قصة سامسونج 2023 لما موظفين حطوا كود سري في ChatGPT واتمنع بعدها.",
    render: (p) => (
      <SlideLayout section="Security" page={p}>
        <div className="grid h-full grid-cols-[1fr_700px] gap-14">
          <div>
            <Title kicker="Rules to follow">Data security & privacy</Title>
            <div className="rise space-y-6">
              {[
                ["Be mindful of what you share", "Prompts may be stored or used for training."],
                ["Never trust output blindly", "Double-check before you use it."],
                ["Know the limitations", "Mistakes, bias and more."],
                ["Read the terms & privacy policy", "Understand how your data is used."],
                ["Use reputable providers", "More likely to have real safeguards."],
              ].map(([t, d]) => (
                <div key={t} className="border-l-[6px] border-primary pl-6">
                  <div className="slide-body font-bold">{t}</div>
                  <div className="slide-caption text-muted-foreground">{d}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[32px] bg-primary p-12 text-primary-foreground">
            <div className="slide-kicker opacity-80">Never paste</div>
            <ul className="slide-body-lg mt-8 space-y-5">
              <li>✕ Passwords & API keys</li>
              <li>✕ Personal ID data</li>
              <li>✕ Client / customer data</li>
              <li>✕ Company confidential code</li>
            </ul>
            <p className="slide-body mt-12 opacity-90">
              Golden rule: if you wouldn't post it publicly, don't paste it.
            </p>
          </div>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Lab — Travel Planner AI Assistant",
    notes:
      "اللاب: كل طالب يبني مساعد تخطيط رحلات بالـ prompt بس. خليهم يطبقوا RTF أو RISEN، ويجربوا few-shot للشكل، وبعدين يحسنوا بالتكرار. خليهم يقارنوا الناتج على أداتين.",
    render: (p) => (
      <SlideLayout section="Lab" page={p}>
        <div className="grid h-full grid-cols-[1fr_900px] gap-14">
          <div>
            <Title kicker="Hands-on · 3 hours">Build a Travel Planner AI Assistant</Title>
            <ol className="rise slide-body space-y-5">
              <li><b className="text-primary">1.</b> Define the role & audience (RTF)</li>
              <li><b className="text-primary">2.</b> Ask clarifying questions first (budget, dates)</li>
              <li><b className="text-primary">3.</b> Fix the output format with an example</li>
              <li><b className="text-primary">4.</b> Iterate 3× and compare two tools</li>
            </ol>
          </div>
          <Prompt label="STARTER PROMPT">
            You are an expert travel planner for Egypt.
            <br />
            Before planning, ask me about: budget, dates, interests, travel style.
            <br />
            Then create a day-by-day itinerary as a table:
            <br />
            Day | Morning | Afternoon | Evening | Est. cost (EGP)
            <br />
            Constraints: realistic travel times, 1 local food tip per day.
          </Prompt>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Lab brief",
    notes: "شغل جماعي: كل فريق يختار حالة استخدام ويسلّم المطلوب.",
    render: (p) => (
      <SlideLayout section={"Lab"} page={p}>
        <Title kicker={"Objective: a prompt-based vacation planner"}>{"Travel planner: your task"}</Title>
        <div className="grid grid-cols-3 gap-8">
          <Card className="min-h-[600px]">
            <Tag>Your team will</Tag>
            <ul className="slide-caption mt-8 list-disc space-y-4 pl-7">
              <li>Define a user need (cultural trip, beach getaway, food vacation…)</li>
              <li>Write and test a zero-shot, a few-shot and a refined role + format prompt</li>
              <li>Test and evaluate them in a GenAI tool</li>
              <li>Reflect on how prompt design affects quality</li>
              <li>Summarize results in a short presentation or poster</li>
            </ul>
          </Card>
          <Card className="min-h-[600px]">
            <Tag>Deliverables</Tag>
            <ul className="slide-caption mt-8 list-disc space-y-4 pl-7">
              <li>3 tested prompts (zero-shot, few-shot, refined)</li>
              <li>Output samples for each prompt</li>
              <li>A short reflection on what worked best and why</li>
              <li>A visual summary: slide, board paper or digital</li>
            </ul>
          </Card>
          <Card className="min-h-[600px]">
            <Tag>Use case ideas</Tag>
            <ul className="slide-caption mt-8 list-disc space-y-4 pl-7">
              <li>Weekend in a historical city</li>
              <li>Adventure trip for teens</li>
              <li>Eco-friendly vacation</li>
              <li>Honeymoon suggestions</li>
              <li>Tech conference planner</li>
              <li>Student budget travel</li>
              <li>Photography tour</li>
              <li>Family beach holiday</li>
              <li>Workation</li>
            </ul>
          </Card>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Self-study courses",
    notes: "وضّح المطلوب: كورسين إجباري (Must) واتنين اختياري. الشهادة جزء من التقييم مع الحضور.",
    render: (p) => (
      <SlideLayout section="What's next" page={p}>
        <Title kicker="Required for evaluation · attendance + certificate">Self-study courses</Title>
        <div className="rise grid grid-cols-2 gap-8">
          {[
            ["Must", "ChatGPT Prompt Engineering for Developers", "DeepLearning.AI"],
            ["Must", "Gen-AI: Tools for the Modern Developer", "MaharaTech"],
            ["Browse", "Exploring Generative AI: Tools, Use Cases & Future Trends", "MaharaTech"],
            ["Browse", "Advanced Prompt Engineering for Everyone", "Coursera"],
          ].map(([b, t, s]) => (
            <Card key={t} className={`min-h-[230px] ${b === "Must" ? "border-primary" : ""}`}>
              <Tag>{b}</Tag>
              <div className="slide-body mt-5 font-bold"><Linked>{t}</Linked></div>
              <div className="slide-caption slide-mono mt-3 text-primary"><Linked>{s}</Linked></div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Course links",
    notes: "الكورسين الإجباريين: DeepLearning.AI و Gen-AI Tools for the Modern Developer.",
    render: (p) => (
      <SlideLayout section={"What's next"} page={p}>
        <Title kicker={"Start here"}>{"Course links"}</Title>
        <div className="rise space-y-7">
          {[["ChatGPT Prompt Engineering for Developers (must)", "https://learn.deeplearning.ai/courses/chatgpt-prompt-eng/lesson/dfbds/introduction"], ["Gen-AI: Tools for the Modern Developer (must)", "https://maharatech.gov.eg/course/view.php?id=2299"], ["Exploring Generative AI: Tools, Use Cases & Future Trends (browse)", "https://maharatech.gov.eg/course/view.php?id=2294"], ["Advanced Prompt Engineering for Everyone (browse)", "https://www.coursera.org/learn/advanced-prompt-engineering-for-everyone"]].map(([t, u]) => (
            <div key={u} className="border-l-[6px] border-primary pl-6">
              <div className="slide-body font-bold">{t}</div>
              <a href={u} target="_blank" rel="noreferrer" className="slide-caption slide-mono break-all text-primary">{u}</a>
            </div>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Thank you",
    notes: "اختم: المهارة دي هتتطور معاك طول مسيرتك. افتح باب الأسئلة.",
    render: () => (
      <SlideLayout tone="red" section="Q & A">
        <div className="rise flex h-full flex-col justify-center">
          <h2 className="slide-title-lg" style={{ fontSize: 200 }}>
            Thank you.
          </h2>
          <p className="slide-body-lg mt-10 max-w-[1200px] opacity-90">
            Questions? Now go write your best prompt yet.
          </p>
        </div>
      </SlideLayout>
    ),
  },
];
