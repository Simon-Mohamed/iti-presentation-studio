import type { ReactNode } from "react";
import { Card, Prompt, SlideLayout, Tag, Title } from "./parts";

export type SlideDef = { title: string; notes: string; render: (page: number) => ReactNode };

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
  // --- SLIDE 01 (PDF Page 1) ---
  {
    title: "Generative AI Tools & Prompt Engineering",
    notes:
      "رحّب بالحضور، وعرّف بنفسك وبمحتوى المحاضرة. المحاضرة 3 ساعات نظري ومناقشات + 3 ساعات عملي وتطبيق باليد. التركيز على فهم الذكاء التوليدي واستخدامه باحتراف ومسؤولية.",
    render: () => (
      <SlideLayout tone="red" section="Information Technology Institute">
        <div className="rise flex h-full flex-col justify-center">
          <div className="slide-kicker opacity-80">Course · 3h Lecture + 3h Lab</div>
          <h1 className="slide-title-lg mt-8 max-w-[1500px]">
            Generative AI Tools <span className="opacity-60">&</span>
            <br />
            Prompt Engineering
          </h1>
          <p className="slide-body-lg mt-10 max-w-[1100px] opacity-90">
            From "what is AI?" to writing prompts that make AI work for you.
          </p>
          <div className="slide-caption slide-mono mt-12 opacity-75">
            Prepared & Delivered by · Eng. Hany Saad
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 02 (PDF Page 2) ---
  {
    title: "The Human Factor in AI",
    notes:
      "اقف عند الجملة دي شوية: الذكاء الاصطناعي مش هيعمل المعجزات لوحده؛ العامل البشري هو المحرك الحقيقي. الإنسان هو اللي بيحدد الهدف، بيصيغ السؤال، وبيقيم النتيجة.",
    render: (p) => (
      <SlideLayout section="Guiding Philosophy" page={p}>
        <div className="flex h-full flex-col justify-center items-center text-center px-12">
          <span className="slide-kicker text-primary">Core Philosophy</span>
          <h2 className="slide-title-lg max-w-[1400px] mt-8 leading-tight">
            “It’s the <span className="hl font-bold">Human Touch</span> that Powers Generative AI Success.”
          </h2>
          <p className="slide-body-lg text-muted-foreground max-w-[900px] mt-8">
            AI is an amplifier of human intent, creativity, and discernment — not a replacement for them.
          </p>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 03 (PDF Page 3) ---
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
            <div className="slide-mono slide-caption text-primary mt-6">maharatech.gov.eg/course/view.php?id=2294</div>
          </Card>
          <Card>
            <span className="slide-caption text-primary font-bold">COURSE #2299</span>
            <div className="slide-subtitle font-bold mt-2">Gen-AI: Tools for the Modern Developer</div>
            <p className="slide-body mt-4 text-muted-foreground">
              Actionable techniques for developers leveraging modern LLMs for coding, refactoring, and debugging.
            </p>
            <div className="slide-mono slide-caption text-primary mt-6">maharatech.gov.eg/course/view.php?id=2299</div>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 04 (PDF Page 4) ---
  {
    title: "Course Outline",
    notes:
      "استعرض مع الطلبة الأجندة والمحطات الستة اللي هنمشي فيها النهارده من الأساسيات لحد اللاب العملي والتطبيقات.",
    render: (p) => (
      <SlideLayout section="Roadmap" page={p}>
        <Title kicker="Agenda">Course Outline</Title>
        <div className="rise grid grid-cols-3 gap-6">
          {[
            ["01", "Evolution & Foundations", "From early computing to generative AI."],
            ["02", "Market Reality & Use Cases", "Jobs, startups, and responsible adoption."],
            ["03", "Introducing Generative AI", "What it creates: text, image, audio & code."],
            ["04", "Models and Tools", "LLMs, tokens, and major platforms."],
            ["05", "Prompt Engineering", "Anatomy, zero/few-shot, CoT, RTF & RISEN."],
            ["06", "Lab & Next Steps", "Build a travel planner assistant."],
          ].map(([n, t, d]) => (
            <div key={n} className="slide-card p-8">
              <span className="slide-mono slide-caption text-primary font-bold">{n}</span>
              <div className="slide-body font-bold mt-3">{t}</div>
              <div className="slide-caption text-muted-foreground mt-2">{d}</div>
            </div>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 05 (PDF Page 5) ---
  {
    title: "What Makes Generative AI Different?",
    notes:
      "الفرق الجوهري: الذكاء التقليدي كان بيحلل ويصنف (Predictive / Analytical)، التوليدي بيخلق محتوى جديد أصلي بناءً على الأنماط اللي اتعلمها (Creative).",
    render: (p) => (
      <SlideLayout section="Foundations" page={p}>
        <Title kicker="The Shift">What Makes Generative AI Different?</Title>
        <div className="rise grid grid-cols-3 gap-8">
          <Card>
            <div className="slide-subtitle text-primary">From Analyzing to Creating</div>
            <p className="slide-body mt-4 text-muted-foreground">
              Traditional AI classifies, filters, and predicts based on past patterns. Generative AI creates <b>new, original content</b> that never existed before.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">Natural Language as Code</div>
            <p className="slide-body mt-4 text-muted-foreground">
              You no longer need specialized syntax or programming languages. Plain human English is now the universal programming interface.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">Multimodal Versatility</div>
            <p className="slide-body mt-4 text-muted-foreground">
              A single foundation model can reason across text, write working code, analyze complex images, and generate audio simultaneously.
            </p>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 06 (PDF Page 6) ---
  {
    title: "Part 1 — Evolution & Foundations",
    notes: "الانتقال للقسم الأول: كيف تطور الذكاء الاصطناعي من القواعد البسيطة حتى النماذج التوليدية الحديثة.",
    render: (p) => SectionSlide(p, "01", "Evolution & Foundations", "From symbolic rules to massive neural representations."),
  },

  // --- SLIDE 07 (PDF Page 7) ---
  {
    title: "AI, ML, DL & Generative AI",
    notes:
      "الدوائر المتداخلة الشهيرة: الذكاء الاصطناعي هو المظلة الكبيرة، جواه تعلم الآلة ML، جواه التعلم العميق DL بالشبكات العصبية، وجواه الذكاء التوليدي GenAI.",
    render: (p) => (
      <SlideLayout section="Terminology" page={p}>
        <Title kicker="Hierarchy">AI → ML → DL → Generative AI</Title>
        <div className="rise grid grid-cols-4 gap-6">
          <div className="slide-card p-8 border-t-4 border-primary">
            <span className="slide-mono slide-caption text-primary font-bold">LEVEL 01</span>
            <div className="slide-subtitle font-bold mt-2">Artificial Intelligence</div>
            <p className="slide-caption text-muted-foreground mt-3">The broad field of creating systems that simulate human intelligence.</p>
          </div>
          <div className="slide-card p-8 border-t-4 border-primary">
            <span className="slide-mono slide-caption text-primary font-bold">LEVEL 02</span>
            <div className="slide-subtitle font-bold mt-2">Machine Learning</div>
            <p className="slide-caption text-muted-foreground mt-3">Algorithms that learn patterns directly from data without explicit rule programming.</p>
          </div>
          <div className="slide-card p-8 border-t-4 border-primary">
            <span className="slide-mono slide-caption text-primary font-bold">LEVEL 03</span>
            <div className="slide-subtitle font-bold mt-2">Deep Learning</div>
            <p className="slide-caption text-muted-foreground mt-3">Multi-layered artificial neural networks capable of learning hierarchical abstractions.</p>
          </div>
          <div className="slide-card p-8 border-t-4 border-primary">
            <span className="slide-mono slide-caption text-primary font-bold">LEVEL 04</span>
            <div className="slide-subtitle font-bold mt-2">Generative AI</div>
            <p className="slide-caption text-muted-foreground mt-3">Deep learning models specialized in producing novel, human-like content across modalities.</p>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 08 (PDF Page 8) ---
  {
    title: "AI: Myth vs. Reality",
    notes:
      "8 خرافات منتشرة وحقائقها: الذكاء الاصطناعي مش وعي خارق، مش معصوم من الخطأ، بيحتاج توجيه بشري، مش هيستبدل كل البشر لكن اللي بيستخدمه هيتفوق على اللي مش بيستخدمه.",
    render: (p) => (
      <SlideLayout section="Grounding" page={p}>
        <Title kicker="Separating Hype From Reality">AI: Myth vs. Reality</Title>
        <div className="rise grid grid-cols-2 gap-8 text-[18px]">
          <div className="slide-card p-7 space-y-4">
            <div className="slide-subtitle font-bold text-destructive">✕ The Myths</div>
            <ul className="space-y-3 text-muted-foreground list-disc list-inside">
              <li>AI thinks and understands just like a human brain.</li>
              <li>AI is 100% objective, unbiased, and error-free.</li>
              <li>AI will eliminate every programming and creative job overnight.</li>
              <li>Generative AI models know everything in real time autonomously.</li>
            </ul>
          </div>
          <div className="slide-card p-7 space-y-4">
            <div className="slide-subtitle font-bold text-primary">✓ The Reality</div>
            <ul className="space-y-3 text-foreground list-disc list-inside">
              <li>AI recognizes statistical patterns; it has no consciousness or real intent.</li>
              <li>Models reflect biases present in their training data and can hallucinate.</li>
              <li>It acts as an intellectual copilot, amplifying skilled professionals.</li>
              <li>Outputs are strictly bounded by context windows and knowledge cutoffs.</li>
            </ul>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 09 (PDF Page 9) ---
  {
    title: "History & Evolution of AI",
    notes:
      "4 حقب زمنية من الخمسينات للنهارده: الرموز والقواعد في الخمسينات والسبعينات، الماشين ليرنينج من الثمانينات للـ 2000، الديب ليرنينج من 2010 لـ 2017، وثورة الـ Transformers من 2017 للآن.",
    render: (p) => (
      <SlideLayout section="Timeline" page={p}>
        <Title kicker="Evolution">History & Eras of AI</Title>
        <div className="rise grid grid-cols-4 gap-6">
          <Card>
            <span className="slide-caption text-primary font-bold">1950s – 1970s</span>
            <div className="slide-subtitle font-bold mt-2">Symbolic AI</div>
            <p className="slide-caption text-muted-foreground mt-3">Rule-based systems, expert logic, and early Turing tests.</p>
          </Card>
          <Card>
            <span className="slide-caption text-primary font-bold">1980s – 2000s</span>
            <div className="slide-subtitle font-bold mt-2">Machine Learning</div>
            <p className="slide-caption text-muted-foreground mt-3">Statistical models, decision trees, and predictive classifiers.</p>
          </Card>
          <Card>
            <span className="slide-caption text-primary font-bold">2010 – 2017</span>
            <div className="slide-subtitle font-bold mt-2">Deep Learning</div>
            <p className="slide-caption text-muted-foreground mt-3">CNNs, RNNs, computer vision breakthroughs, and big data training.</p>
          </Card>
          <Card>
            <span className="slide-caption text-primary font-bold">2017 – PRESENT</span>
            <div className="slide-subtitle font-bold mt-2">Generative AI & LLMs</div>
            <p className="slide-caption text-muted-foreground mt-3">Transformers, foundation models, multimodal agents, and zero-shot reasoning.</p>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 10 (PDF Page 10) ---
  {
    title: "Why Do We Need to Know About Gen AI?",
    notes:
      "ليه لازم نتعلم Gen AI دلوقتي؟ عشان الإنتاجية بتتضاعف، الابتكار بيتسارع، وسوق العمل بيعيد تشكيل المهارات المطلوبة فوراً.",
    render: (p) => (
      <SlideLayout section="Why Now?" page={p}>
        <Title kicker="Relevance">Why Do We Need to Know About Gen AI?</Title>
        <div className="rise grid grid-cols-3 gap-8">
          <Card>
            <div className="slide-subtitle text-primary">Unprecedented Productivity</div>
            <p className="slide-body mt-4 text-muted-foreground">
              Automates repetitive cognitive grunt work — draft writing, boilerplate code, documentation, and data formatting.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">Accelerated Innovation</div>
            <p className="slide-body mt-4 text-muted-foreground">
              Enables solo developers and small teams to build software prototypes and test hypotheses in hours instead of months.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">Workforce Expectation</div>
            <p className="slide-body mt-4 text-muted-foreground">
              Leading tech companies and clients actively prioritize professionals who integrate AI tooling into daily workflows.
            </p>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 11 (PDF Page 11) ---
  {
    title: "Who Should Learn About Gen AI?",
    notes:
      "مين المفروض يتعلم؟ المطورين لكتابة الكود واختباره، مصممي المنتجات وصناع المحتوى، والمديرين وقادة الأعمال لاتخاذ قرارات استراتيجية.",
    render: (p) => (
      <SlideLayout section="Audience" page={p}>
        <Title kicker="Universal Applicability">Who Should Learn About Gen AI?</Title>
        <div className="rise grid grid-cols-3 gap-8">
          <Card>
            <div className="slide-subtitle text-primary">Software Developers</div>
            <p className="slide-body mt-4 text-muted-foreground">
              For rapid prototyping, test-driven generation, debugging tricky stack traces, and learning unfamiliar frameworks quickly.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">Creators & Designers</div>
            <p className="slide-body mt-4 text-muted-foreground">
              For ideation, mood boarding, marketing copy generation, visual asset drafts, and automated localization.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">Business & Product Leaders</div>
            <p className="slide-body mt-4 text-muted-foreground">
              To identify high-ROI use cases, assess architectural feasibility, manage data risk, and guide digital transformation.
            </p>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 12 (PDF Page 12) ---
  {
    title: "Will AI Replace Jobs / Employees?",
    notes:
      "السؤال اللي شاغل الكل: هل الذكاء الاصطناعي هيستبدل الموظفين؟ الإجابة: مش الذكاء الاصطناعي اللي هيستبدلك، الإنسان اللي بيتقن استخدام الذكاء الاصطناعي هو اللي هيستبدل اللي مش بيستخدمه.",
    render: (p) => (
      <SlideLayout section="Workforce Reality" page={p}>
        <Title kicker="The Big Question">Will AI Replace Jobs or Employees?</Title>
        <div className="slide-card p-10 space-y-6">
          <div className="slide-title font-bold text-primary">
            “AI will not replace humans. But humans using AI will replace humans who do not.”
          </div>
          <div className="rise grid grid-cols-3 gap-6 pt-6">
            <div className="border-l-4 border-primary pl-4">
              <div className="slide-body font-bold">Shift, Not Erasure</div>
              <div className="slide-caption text-muted-foreground mt-1">Jobs evolve to higher-level supervision, problem framing, and evaluation.</div>
            </div>
            <div className="border-l-4 border-primary pl-4">
              <div className="slide-body font-bold">New Specializations</div>
              <div className="slide-caption text-muted-foreground mt-1">Emergence of Prompt Engineers, AI Safety Officers, and RAG Architects.</div>
            </div>
            <div className="border-l-4 border-primary pl-4">
              <div className="slide-body font-bold">The Multiplier Effect</div>
              <div className="slide-caption text-muted-foreground mt-1">A single engineer accomplishes the output of a multi-person team.</div>
            </div>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 13 (PDF Page 13) ---
  {
    title: "Gen-AI Tools in Work Statistics",
    notes:
      "إحصائيات مايكروسوفت ولينكد إن من صفحة 13 في الـ PDF: 75% من الموظفين المعرفيين بيستخدموا الذكاء الاصطناعي في شغلهم، 79% من القادة مقتنعين إنه أساسي للتنافسية، ودراسة Nielsen Norman Group أكدت زيادة كفاءة الموظفين بنسبة 66%.",
    render: (p) => (
      <SlideLayout section="Market Data" page={p}>
        <Title kicker="Statistics">Gen-AI Adoption & Workforce Impact</Title>
        <div className="rise grid grid-cols-3 gap-8">
          <div className="slide-card p-9 text-center space-y-4">
            <div className="slide-title-lg text-primary font-bold">75%</div>
            <div className="slide-body font-bold">Knowledge Workers</div>
            <p className="slide-caption text-muted-foreground">
              Already leverage generative AI tools in daily corporate workflows to meet growing project demands. (Microsoft / LinkedIn Work Trend Index)
            </p>
          </div>
          <div className="slide-card p-9 text-center space-y-4">
            <div className="slide-title-lg text-primary font-bold">79%</div>
            <div className="slide-body font-bold">Business Leaders</div>
            <p className="slide-caption text-muted-foreground">
              Agree their company must adopt AI to remain competitive, with 66% stating they would not hire someone without AI skills.
            </p>
          </div>
          <div className="slide-card p-9 text-center space-y-4">
            <div className="slide-title-lg text-primary font-bold">+66%</div>
            <div className="slide-body font-bold">Productivity Surge</div>
            <p className="slide-caption text-muted-foreground">
              Nielsen Norman Group benchmark shows knowledge workers complete tasks 66% faster with generative AI assistance.
            </p>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 14 (PDF Page 14) ---
  {
    title: "Part 2 — Market Reality & Use Cases",
    notes: "الانتقال للقسم الثاني: واقع السوق، فرص العمل الحر، والشركات الناشئة القائمة على الذكاء التوليدي.",
    render: (p) => SectionSlide(p, "02", "Market Reality & Use Cases", "Freelancing opportunities, AI startups, and responsible adoption."),
  },

  // --- SLIDE 15 (PDF Page 15) ---
  {
    title: "Sample GenAI Freelancing Jobs",
    notes:
      "استعراض وظائف العمل الحر الحقيقية من Upwork ومستقل وخمسات: بناء الشات بوت، تحسين الـ Prompts، إنشاء المحتوى، ودمج الـ APIs.",
    render: (p) => (
      <SlideLayout section="Freelancing Opportunities" page={p}>
        <Title kicker="Upwork & Mostaql">Sample GenAI Freelancing Jobs</Title>
        <div className="rise grid grid-cols-3 gap-8">
          <Card>
            <span className="slide-caption text-primary font-bold">UPWORK · HOURLY & FIXED</span>
            <div className="slide-subtitle font-bold mt-2">Custom AI Assistant & RAG Developer</div>
            <p className="slide-body mt-3 text-muted-foreground">
              Building private document QA chatbots using LangChain, OpenAI APIs, and vector databases for SMB clients.
            </p>
          </Card>
          <Card>
            <span className="slide-caption text-primary font-bold">UPWORK · SPECIALIST</span>
            <div className="slide-subtitle font-bold mt-2">Prompt Optimization & Evaluation</div>
            <p className="slide-body mt-3 text-muted-foreground">
              Refining system prompts for customer support bots to eliminate hallucinations and reduce token costs.
            </p>
          </Card>
          <Card>
            <span className="slide-caption text-primary font-bold">REGIONAL · MOSTAQL / KHAMSAT</span>
            <div className="slide-subtitle font-bold mt-2">AI-Powered Content & Translation Automation</div>
            <p className="slide-body mt-3 text-muted-foreground">
              Automated bilingual workflows for e-commerce catalog generation, SEO articles, and brand copy.
            </p>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 16 (PDF Page 16) ---
  {
    title: "Gen-AI Startups Ecosystem",
    notes:
      "شركات ناشئة معتمدة كلياً على الذكاء التوليدي من صفحة 16 في الـ PDF: Loop-x, Gemelo, Apriora, Velents, Nancy, Mariana. نماذج حقيقية قدرت تجمع تمويل وتبني منتجات سريعة.",
    render: (p) => (
      <SlideLayout section="Startup Landscape" page={p}>
        <Title kicker="Ecosystem">Gen-AI Powered Startups</Title>
        <div className="rise grid grid-cols-3 gap-6">
          {[
            { name: "Apriora", field: "Autonomous AI Interviewer", desc: "Live voice candidate screeners in technical and cultural interviews." },
            { name: "Velents", field: "AI Recruitment Platform", desc: "Automated candidate assessment, video scoring, and hiring pipelines." },
            { name: "Gemelo.ai", field: "Digital Twins & Voice", desc: "Cloning human voice and likeness for dynamic interactive video generation." },
            { name: "Loop-x", field: "AI Workflows", desc: "Autonomous operational agent chains streamlining enterprise operations." },
            { name: "Nancy AI", field: "Talent Sourcing", desc: "Deep automated talent search and automated engagement workflows." },
            { name: "Mariana", field: "Marketing Automation", desc: "Hyper-targeted B2B marketing copy and programmatic ad campaigns." },
          ].map((s) => (
            <div key={s.name} className="slide-card p-6">
              <span className="slide-caption text-primary font-bold">{s.field}</span>
              <div className="slide-body font-bold mt-2">{s.name}</div>
              <div className="slide-caption text-muted-foreground mt-2">{s.desc}</div>
            </div>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 17 (PDF Page 17) ---
  {
    title: "How to Use AI Responsibly?",
    notes:
      "الاستخدام المسؤول للذكاء الاصطناعي: للطالب في المذاكرة، وللمحترف في العمل. الذكاء الاصطناعي بيساعدك تفهم مش بينقل وخلاص.",
    render: (p) => (
      <SlideLayout section="Ethics & Responsibility" page={p}>
        <Title kicker="Best Practices">How to Use AI Tools Responsibly?</Title>
        <div className="rise grid grid-cols-2 gap-10">
          <div className="slide-card p-8 space-y-4">
            <div className="slide-subtitle font-bold text-primary">As a Student / Trainee</div>
            <ul className="space-y-3 slide-body text-muted-foreground list-disc list-inside">
              <li>Use AI as a patient 1-on-1 tutor to clarify difficult concepts.</li>
              <li>Ask for explanations, conceptual analogies, and alternative code patterns.</li>
              <li>Never copy paste solutions blindly without understanding every line.</li>
              <li>Verify generated code against official framework documentation.</li>
            </ul>
          </div>
          <div className="slide-card p-8 space-y-4">
            <div className="slide-subtitle font-bold text-primary">As a Professional Engineer</div>
            <ul className="space-y-3 slide-body text-muted-foreground list-disc list-inside">
              <li>Never paste proprietary source code, secrets, or API keys into public chats.</li>
              <li>Review generated code for edge cases, performance bottlenecks, and security.</li>
              <li>Disclose AI usage transparently per team and client guidelines.</li>
              <li>Treat the model output as an unreviewed junior engineer pull request.</li>
            </ul>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 18 (PDF Page 18) ---
  {
    title: "Startup Spotlight: Apriora AI",
    notes:
      "مثال تطبيقي لشركة Apriora من صفحة 18 في الـ PDF: وكيل ذكاء اصطناعي صوتي بيعمل إنترفيو كامل مع المرشح، وبيحلل إجاباته كود ونقاش وبيطلع تقرير مفصل.",
    render: (p) => (
      <SlideLayout section="Case Study" page={p}>
        <Title kicker="Product Spotlight">Apriora AI · Autonomous AI Recruiter</Title>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div className="slide-card p-10 space-y-6">
            <div className="slide-subtitle text-primary font-bold">Real-time Conversational Candidate Screening</div>
            <p className="slide-body-lg text-foreground">
              Apriora provides an AI interviewer named “Alex” that conducts real-time video/voice interviews for technical and non-technical roles.
            </p>
            <ul className="space-y-3 slide-body text-muted-foreground list-disc list-inside">
              <li>Dynamically adapts follow-up questions based on candidate depth.</li>
              <li>Analyzes live coding syntax, problem solving, and behavioral signals.</li>
              <li>Produces unbiased, structured rubrics and hiring recommendation dossiers.</li>
            </ul>
          </div>
          <div className="slide-card p-10 bg-primary text-primary-foreground space-y-4">
            <div className="slide-caption opacity-80 uppercase tracking-wider">BUSINESS IMPACT</div>
            <div className="slide-title">10x Faster Hiring Cycles</div>
            <p className="slide-caption opacity-90 leading-relaxed mt-4">
              Eliminates scheduling lag, ensures 100% of applicants receive an interview, and frees senior engineering leaders from initial screening rounds.
            </p>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 19 (PDF Page 19) ---
  {
    title: "Part 3 — Introducing Generative AI",
    notes: "الانتقال للقسم الثالث: الدخول في صلب الذكاء الاصطناعي التوليدي وأنواعه.",
    render: (p) => SectionSlide(p, "03", "Introducing Generative AI", "Definitions, modalities, and foundational terminology."),
  },

  // --- SLIDE 20 (PDF Page 20) ---
  {
    title: "What's Generative AI?",
    notes:
      "التعريف الرسمي من صفحة 20 في الـ PDF: فرع من الذكاء الاصطناعي يركز على إنشاء محتوى جديد (نصوص، صور، صوت، كود) مشابه للمحتوى البشري، مبني على التعلم العميق والـ Neural Networks.",
    render: (p) => (
      <SlideLayout section="Definitions" page={p}>
        <Title kicker="Formal Definition">What is Generative AI?</Title>
        <div className="slide-card p-10 space-y-6">
          <p className="slide-body-lg text-foreground max-w-[1400px]">
            <b>Generative AI</b> is a category of artificial intelligence models that can generate <b>new text, images, audio, synthetic data, or code</b> in response to natural language prompts.
          </p>
          <div className="rise grid grid-cols-4 gap-6 pt-6">
            <div className="rounded-2xl bg-muted p-6">
              <div className="slide-body font-bold text-primary">Text & Prose</div>
              <div className="slide-caption text-muted-foreground mt-2">Articles, summaries, translation, and structured dialogue.</div>
            </div>
            <div className="rounded-2xl bg-muted p-6">
              <div className="slide-body font-bold text-primary">Code & SQL</div>
              <div className="slide-caption text-muted-foreground mt-2">Functions, unit tests, bug fixes, and architectural scaffolding.</div>
            </div>
            <div className="rounded-2xl bg-muted p-6">
              <div className="slide-body font-bold text-primary">Visuals & Video</div>
              <div className="slide-caption text-muted-foreground mt-2">Photorealistic imagery, concept art, and video generation.</div>
            </div>
            <div className="rounded-2xl bg-muted p-6">
              <div className="slide-body font-bold text-primary">Audio & Speech</div>
              <div className="slide-caption text-muted-foreground mt-2">Voice cloning, music composition, and real-time speech translation.</div>
            </div>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 21 (PDF Page 21) ---
  {
    title: "AI Terms — LLM",
    notes:
      "ندخل في المصطلحات التقنية: الـ Large Language Model هو عقل الأنظمة دي، اتدرب على ملايين النصوص من الإنترنت والكتب والأبحاث عشان يفهم السياق ويكتب زي البشر ويجاوب ويبرمج.",
    render: (p) => (
      <SlideLayout section="Technical Foundations" page={p}>
        <Title kicker="Key Concepts">AI Terms · Large Language Models</Title>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div className="slide-card space-y-6 p-10">
            <div className="slide-subtitle text-primary font-bold">What is a Large Language Model (LLM)?</div>
            <p className="slide-body-lg text-foreground">
              An advanced AI system trained on massive amounts of text data to <b>understand and generate human-like text</b>.
            </p>
            <ul className="space-y-4 slide-body text-muted-foreground list-disc list-inside">
              <li>Learns statistical relationships, grammar, context, and reasoning from vast text corpora.</li>
              <li>Capable of answering questions, writing varied content, summarizing, and natural conversation.</li>
              <li>Acts as the foundational engine behind tools like ChatGPT, Claude, and Gemini.</li>
            </ul>
          </div>
          <div className="space-y-5">
            <Card>
              <div className="slide-caption text-primary font-bold">SCALE & SCOPE</div>
              <div className="slide-body mt-2">Billions of parameters capturing real-world knowledge and language nuances.</div>
            </Card>
            <Card>
              <div className="slide-caption text-primary font-bold">VERSATILITY</div>
              <div className="slide-body mt-2">A single model handles coding, creative writing, analysis, and translation.</div>
            </Card>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 22 (PDF Page 22) ---
  {
    title: "AI Terms — Core Vocabulary",
    notes:
      "المصطلحات دي لازم تكون في دم كل مطور: الـ Prompt هو السؤال أو التوجيه، الـ Completion هو الرد، الـ Tokens هي العملة اللي بيقيس بيها الموديل (تقريباً 1000 توكن = 750 كلمة)، وهندسة الأوامر هي فن صياغة التعليمات دي.",
    render: (p) => (
      <SlideLayout section="Technical Foundations" page={p}>
        <Title kicker="Key Concepts">AI Terms · Core Vocabulary</Title>
        <div className="rise grid grid-cols-2 gap-8">
          <Card>
            <div className="slide-subtitle text-primary">Prompt</div>
            <p className="slide-body mt-3 text-muted-foreground">
              Text input given to an AI model to elicit a specific response or output, guiding the model's generation process and decision-making.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">Completion</div>
            <p className="slide-body mt-3 text-muted-foreground">
              The output or response generated by an AI model based on the given prompt, representing its attempt to complete, answer, or extend the input.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">Tokens</div>
            <p className="slide-body mt-3 text-muted-foreground">
              The fundamental unit of text processing. Azure OpenAI breaks text into tokens: <br />
              <b className="text-foreground">1,000 tokens ≈ 750 words</b>. Words are split into character chunks.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">Prompt Engineering</div>
            <p className="slide-body mt-3 text-muted-foreground">
              The process of structuring instructions that can be interpreted and understood by a generative AI model to perform a specific task.
            </p>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 23 (PDF Page 23) ---
  {
    title: "AI Terms in Action",
    notes:
      "هنا بنوضح بمثال عملي بسيط: 'ChatGPT is smart' بتساوي 4 توكنز. والـ Prompt السيء والـ Prompt الجيد والفرق في النتيجة. التأكيد على الجملة الذهبية: It’s the Human Touch that Powers Generative AI Success.",
    render: (p) => (
      <SlideLayout section="Practical Examples" page={p}>
        <Title kicker="Visual Breakdown">It’s the Human Touch that Powers AI</Title>
        <div className="rise grid grid-cols-3 gap-8">
          <div className="slide-card p-8">
            <span className="slide-caption text-primary font-bold">01 · PROMPT & COMPLETION</span>
            <div className="slide-body font-bold mt-4">Prompt:</div>
            <div className="slide-caption text-muted-foreground italic">“Write a bedtime story about a robot and a cat.”</div>
            <div className="slide-body font-bold mt-6">Completion:</div>
            <div className="slide-caption text-muted-foreground italic">“Once upon a time, a robot named Zeno found a lost cat in a scrapyard…”</div>
          </div>
          <div className="slide-card p-8">
            <span className="slide-caption text-primary font-bold">02 · TOKEN BREAKDOWN</span>
            <div className="slide-body font-bold mt-4">“ChatGPT is smart”</div>
            <div className="slide-body text-primary font-mono text-[24px] mt-2 font-bold">= 4 Tokens</div>
            <p className="slide-caption text-muted-foreground mt-4">
              Most English words equal 1–2 tokens. Punctuation, capitalization, and non-English scripts take more tokens.
            </p>
          </div>
          <div className="slide-card p-8 bg-primary text-primary-foreground">
            <span className="slide-caption opacity-80">03 · PROMPT SKILL</span>
            <div className="slide-body font-bold mt-4">Human Direction Matters</div>
            <p className="slide-caption opacity-90 mt-4 leading-relaxed">
              The model produces generic outputs unless human creativity and domain knowledge steer it with clarity, constraints, and context.
            </p>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 24 (PDF Page 24) ---
  {
    title: "Part 4 — Models and Tools",
    notes: "الانتقال للقسم الرابع: استعراض أهم نماذج الـ AI والأدوات المتاحة حالياً في السوق.",
    render: (p) => SectionSlide(p, "04", "Models and Tools", "Navigating the ecosystem of foundation models and chat platforms."),
  },

  // --- SLIDE 25 (PDF Page 25) ---
  {
    title: "Top AI Models & Chat Tools",
    notes:
      "استعرض مع الطلبة أشهر النماذج وأدوات الشات: مش بس ChatGPT، عندنا Claude القوي في البرمجة والكتابة، Gemini من جوجل، Perplexity لمحركات البحث، DeepSeek، Copilot و Poe.",
    render: (p) => (
      <SlideLayout section="Ecosystem Overview" page={p}>
        <Title kicker="Landscape">Top AI Models & Chat-based Tools</Title>
        <div className="rise grid grid-cols-4 gap-6">
          {[
            { name: "ChatGPT (OpenAI)", desc: "The pioneer; versatile for coding, analysis & reasoning" },
            { name: "Claude (Anthropic)", desc: "Excels in nuance, large context windows & clean code" },
            { name: "Gemini (Google)", desc: "Native multimodal with massive 1M+ token context" },
            { name: "Microsoft Copilot", desc: "Integrated across Office 365, Windows & Edge" },
            { name: "Perplexity AI", desc: "Conversational answer engine with live web citations" },
            { name: "DeepSeek", desc: "High-performance open weights & reasoning models" },
            { name: "Grok (xAI)", desc: "Real-time X platform access with conversational tone" },
            { name: "Poe / Qwen", desc: "Multi-bot aggregation platforms & open multilingual models" },
          ].map((tool) => (
            <div key={tool.name} className="slide-card p-7">
              <div className="slide-body font-bold text-primary">{tool.name}</div>
              <div className="slide-caption text-muted-foreground mt-3">{tool.desc}</div>
            </div>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 26 (PDF Page 26) ---
  {
    title: "OpenAI Models Overview",
    notes:
      "تفصيل نماذج OpenAI المتنوعة: النماذج الذكية المتعددة الخطوات زي GPT-4o، النماذج الاقتصادية السريعة زي 4o-mini، نماذج التفكير والاستنتاج o1، وأدوات الصوت والصور DALL-E و Whisper.",
    render: (p) => (
      <SlideLayout section="OpenAI Ecosystem" page={p}>
        <Title kicker="API & Capabilities">OpenAI Models Overview</Title>
        <div className="rise grid grid-cols-3 gap-7">
          <div className="slide-card p-8 border-t-4 border-primary">
            <div className="slide-subtitle font-bold text-primary">GPT-4o & 4o-mini</div>
            <p className="slide-body text-muted-foreground mt-3">
              Flagship omni models for complex, multi-step tasks. 4o-mini offers fast, affordable intelligence for lightweight workloads.
            </p>
          </div>
          <div className="slide-card p-8 border-t-4 border-primary">
            <div className="slide-subtitle font-bold text-primary">o1 & o1-mini</div>
            <p className="slide-body text-muted-foreground mt-3">
              Reasoning models trained with reinforcement learning to think through hard science, coding, and math problems before answering.
            </p>
          </div>
          <div className="slide-card p-8 border-t-4 border-primary">
            <div className="slide-subtitle font-bold text-primary">Specialized Models</div>
            <p className="slide-body text-muted-foreground mt-3">
              <b>DALL·E</b> for image generation, <b>Whisper</b> for speech-to-text, <b>TTS</b> for voice synthesis, plus Embeddings & Moderation.
            </p>
          </div>
        </div>
        <div className="slide-prompt mt-8 p-6 text-center text-muted-foreground slide-body">
          OpenAI API allows fine-tuning and custom system instructions to adapt models to specific domains.
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 27 (PDF Page 27) ---
  {
    title: "Sora: Text-to-Video Model",
    notes:
      "Sora نموذج توليد الفيديو الثوري من OpenAI: بيقدر ينشئ فيديوهات واقعية ومبتكرة بدقة عالية جداً ولمدة دقيقة كاملة بناءً على وصف نصي فقط.",
    render: (p) => (
      <SlideLayout section="Next-Gen Modality" page={p}>
        <Title kicker="Video Generation">Sora: Text-to-Video Model</Title>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div className="slide-card p-10 space-y-6">
            <div className="slide-subtitle text-primary font-bold">Realistic & Imaginative Scenes from Text</div>
            <p className="slide-body-lg text-foreground">
              OpenAI’s diffusion model capable of generating complex scenes with multiple characters, specific types of motion, and accurate subject and background details.
            </p>
            <ul className="space-y-3 slide-body text-muted-foreground list-disc list-inside">
              <li>Generates up to 60 seconds of high-definition video.</li>
              <li>Understands how objects exist and interact in physical space.</li>
              <li>Maintains character persistence across multiple camera angles.</li>
            </ul>
          </div>
          <div className="slide-card p-10 bg-primary text-primary-foreground space-y-4">
            <div className="slide-caption opacity-80 uppercase tracking-wider">OFFICIAL REFERENCE</div>
            <div className="slide-title">openai.com/sora</div>
            <p className="slide-caption opacity-90 leading-relaxed mt-4">
              Demonstrates physics simulation and cinematic motion synthesis directly from natural language prompts.
            </p>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 28 (PDF Page 28) ---
  {
    title: "AI Tools Capabilities & Use Cases",
    notes:
      "ثماني قدرات أساسية لازم يعرفوها: توليد النصوص، المحادثة التفاعلية، تحليل المشاعر، الترجمة الفورية، الإجابة عن الأسئلة، كتابة المحتوى الإبداعي، التصنيف، وتوليد الأكواد البرمجية.",
    render: (p) => (
      <SlideLayout section="What Can AI Do?" page={p}>
        <Title kicker="Capabilities">AI Tools Capabilities & Use Cases</Title>
        <div className="rise grid grid-cols-4 gap-6">
          {[
            { num: "01", title: "Text Generation", desc: "Full sentences, paragraphs, blogs & formal reports" },
            { num: "02", title: "Conversational AI", desc: "Dynamic chatbots and natural language customer support" },
            { num: "03", title: "Sentiment Analysis", desc: "Evaluating customer reviews as positive, neutral, or negative" },
            { num: "04", title: "Translation", desc: "High-accuracy multilingual translation preserving context" },
            { num: "05", title: "Question Answering", desc: "Extracting verified answers from large documents" },
            { num: "06", title: "Content Creation", desc: "Drafting ad copy, scripts, articles, and poetry" },
            { num: "07", title: "Text Classification", desc: "Categorizing incoming support tickets, spam, or genres" },
            { num: "08", title: "Code Generation", desc: "Writing functions, unit tests, SQL queries, and bug fixes" },
          ].map((item) => (
            <div key={item.num} className="slide-card p-7">
              <span className="slide-mono slide-caption text-primary font-bold">{item.num}</span>
              <div className="slide-body font-bold mt-3">{item.title}</div>
              <div className="slide-caption text-muted-foreground mt-2">{item.desc}</div>
            </div>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 29 (PDF Page 29) ---
  {
    title: "Exploring Gen-AI New Features",
    notes:
      "النماذج اتطورت جداً ومبقتش مجرد صندوق شات: دلوقتي فيه Canvas و Artifacts لتعديل الكود والمستندات لايف، فيه Vision لفهم الصور، وفيه الصوت اللحظي Advanced Voice، ومترجم الأكواد Code Interpreter لتحليل ملفات Excel.",
    render: (p) => (
      <SlideLayout section="Modern Interfaces" page={p}>
        <Title kicker="Beyond Chat">Exploring Gen-AI New Features</Title>
        <div className="rise grid grid-cols-3 gap-8">
          <Card>
            <div className="slide-subtitle text-primary">Interactive Canvas & Artifacts</div>
            <p className="slide-body mt-3 text-muted-foreground">
              Dedicated side-by-side workspace to view, edit, run, and iterate on code, markdown docs, and UI prototypes without re-prompting.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">Multimodal Vision & Voice</div>
            <p className="slide-body mt-3 text-muted-foreground">
              Upload diagrams, wireframes, and charts for instant analysis. Low-latency voice mode for natural real-time conversations.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">Data Analysis & Sandboxes</div>
            <p className="slide-body mt-3 text-muted-foreground">
              Execute Python code internally to process CSV files, generate graphs, perform statistical analyses, and export clean sheets.
            </p>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 30 (PDF Page 30) ---
  {
    title: "Part 5 — Prompt Engineering",
    notes: "الانتقال للقسم الأهم في الكورس: هندسة الأوامر Prompt Engineering.",
    render: (p) => SectionSlide(p, "05", "Prompt Engineering", "The art and science of guiding language models to high-value outcomes."),
  },

  // --- SLIDE 31 (PDF Page 31) ---
  {
    title: "Introducing Prompt Engineering",
    notes:
      "تعريف هندسة الأوامر: فن وعلم صياغة المدخلات عشان نوصل للنتيجة الصح. جودة الـ Prompt = جودة الناتج. العناصر الأساسية: الوضوح Clarity، السياق Context، والإبداع Creativity. والتحدي: الموازنة بين التحديد والمساحة وتفادي التحيز.",
    render: (p) => (
      <SlideLayout section="Fundamentals" page={p}>
        <Title kicker="Core Definition">Introducing Prompt Engineering</Title>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-10">
          <div className="slide-card p-9 space-y-6">
            <p className="slide-body-lg text-foreground">
              <b>Prompt Engineering</b> is the art and science of crafting inputs (prompts) that guide an AI to produce desired outputs.
            </p>
            <div className="border-l-4 border-primary pl-5">
              <div className="slide-body font-bold text-primary">Why It Matters</div>
              <div className="slide-caption text-muted-foreground mt-1">
                The quality of the prompt directly influences the AI's response. Garbage in → garbage out; precise guidance unlocks expert results.
              </div>
            </div>
            <div className="border-l-4 border-primary pl-5">
              <div className="slide-body font-bold text-primary">Key Challenges</div>
              <div className="slide-caption text-muted-foreground mt-1">
                Balancing specificity vs. creative openness, avoiding hallucinations, and ensuring ethical interactions.
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div className="slide-card p-6">
              <div className="slide-body font-bold text-primary">01 · Clarity</div>
              <div className="slide-caption text-muted-foreground mt-1">Clear, concise instructions leave no room for ambiguity.</div>
            </div>
            <div className="slide-card p-6">
              <div className="slide-body font-bold text-primary">02 · Context</div>
              <div className="slide-caption text-muted-foreground mt-1">Relevant background info steers the model towards appropriate domain depth.</div>
            </div>
            <div className="slide-card p-6">
              <div className="slide-body font-bold text-primary">03 · Creativity</div>
              <div className="slide-caption text-muted-foreground mt-1">Thoughtful framing elicits more insightful, tailored problem-solving.</div>
            </div>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 32 (PDF Page 32) ---
  {
    title: "Elements of a Prompt",
    notes:
      "تشريح الـ Prompt لأربعة عناصر: 1) التعليمات Instruction المطلوب ينفذها، 2) السياق Context، 3) البيانات المدخلة Input Data، 4) ومؤشر المخرجات Output Indicator (الشكل المطلوب).",
    render: (p) => (
      <SlideLayout section="Anatomy" page={p}>
        <Title kicker="Structure">The 4 Elements of an Effective Prompt</Title>
        <div className="rise grid grid-cols-4 gap-6">
          <div className="slide-card p-8 border-t-4 border-primary">
            <span className="slide-mono slide-caption text-primary font-bold">01</span>
            <div className="slide-subtitle font-bold mt-3">Instruction</div>
            <p className="slide-caption text-muted-foreground mt-3">
              A specific task or action you want the model to perform (e.g., summarize, translate, calculate, classify).
            </p>
          </div>
          <div className="slide-card p-8 border-t-4 border-primary">
            <span className="slide-mono slide-caption text-primary font-bold">02</span>
            <div className="slide-subtitle font-bold mt-3">Context</div>
            <p className="slide-caption text-muted-foreground mt-3">
              External background information, audience details, or role parameters that steer the response.
            </p>
          </div>
          <div className="slide-card p-8 border-t-4 border-primary">
            <span className="slide-mono slide-caption text-primary font-bold">03</span>
            <div className="slide-subtitle font-bold mt-3">Input Data</div>
            <p className="slide-caption text-muted-foreground mt-3">
              The specific content, passage, code snippet, or question we want the model to evaluate and work on.
            </p>
          </div>
          <div className="slide-card p-8 border-t-4 border-primary">
            <span className="slide-mono slide-caption text-primary font-bold">04</span>
            <div className="slide-subtitle font-bold mt-3">Output Indicator</div>
            <p className="slide-caption text-muted-foreground mt-3">
              The exact type or format of output desired: JSON, markdown table, bullet points, or word count limit.
            </p>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 33 (PDF Page 33) ---
  {
    title: "Zero-Shot Prompting",
    notes:
      "أسلوب الـ Zero-shot يعني بتطلب من الموديل المهمة مباشرة من غير ما تديله أي أمثلة سابقة. الموديل بيعتمد على معرفته العامة المدرب عليها. الأمثلة: لخص المقال، ترجم جملة، قيم تأثير السوشيال ميديا.",
    render: (p) => (
      <SlideLayout section="Techniques · Zero-Shot" page={p}>
        <Title kicker="Technique 01">Zero-Shot Prompting</Title>
        <div className="grid grid-cols-[1fr_1.1fr] gap-10 items-center">
          <div className="slide-card p-9 space-y-5">
            <div className="slide-subtitle text-primary font-bold">Task Without Prior Examples</div>
            <p className="slide-body text-foreground">
              Presenting a task directly to the AI model without providing prior examples or explicit task-specific demonstrations.
            </p>
            <p className="slide-caption text-muted-foreground">
              The model relies entirely on its pre-trained general knowledge, vocabulary, and pattern recognition to infer the appropriate answer.
            </p>
          </div>
          <div className="space-y-4">
            <div className="slide-caption font-bold text-primary">REAL EXAMPLES FROM PRACTICE</div>
            <Prompt label="EXAMPLE 1">“Assess the impact of social media on teenage mental health.”</Prompt>
            <Prompt label="EXAMPLE 2">“Translate 'Hello, how are you?' into French.”</Prompt>
            <Prompt label="EXAMPLE 3">“Summarize this article in 3 concise bullet points.”</Prompt>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 34 (PDF Page 34) ---
  {
    title: "Few-Shot Prompting Overview",
    notes:
      "أسلوب الـ Few-shot بتديله مثال أو 2 أو 3 عشان يفهم الفورمات أو أسلوب الإجابة قبل ما تسأله سؤالك. مناسب جداً في تحليل المشاعر وتصنيف البيانات المعقدة.",
    render: (p) => (
      <SlideLayout section="Techniques · Few-Shot" page={p}>
        <Title kicker="Technique 02">Few-Shot Prompting · Overview</Title>
        <div className="grid grid-cols-2 gap-10">
          <div className="slide-card p-9 space-y-5">
            <div className="slide-subtitle text-primary font-bold">Learning from Demonstrations</div>
            <p className="slide-body text-foreground">
              Providing the AI model with a limited number of input-output examples to learn from before expecting it to execute the new task.
            </p>
            <p className="slide-caption text-muted-foreground">
              This in-context learning dramatically improves output adherence to strict tone, format, and nuanced categorization criteria.
            </p>
          </div>
          <div className="slide-card p-9 space-y-5">
            <div className="slide-subtitle text-primary font-bold">Key Use Cases</div>
            <ul className="space-y-3 slide-body text-muted-foreground list-disc list-inside">
              <li>When a bit of context or demonstration greatly aids model performance.</li>
              <li>Sentiment analysis with nuanced brand standards.</li>
              <li>Complex entity extraction and specialized data categorization.</li>
              <li>When a strict schema or custom syntax is required for integration.</li>
            </ul>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 35 (PDF Page 35) ---
  {
    title: "Few-Shot Prompting — Customer Support",
    notes:
      "ده المثال اللي موجود في الـ PDF صفحة 35: خدمة العملاء. بنديله جمل العميل والرد المؤدب المناسب في مثالين، وبعدين بنديله الجملة التالتة وهو يكمل بنفس النبرة المحترفة والمتعاطفة.",
    render: (p) => (
      <SlideLayout section="Techniques · Few-Shot Example" page={p}>
        <Title kicker="Customer Support Tone Conversion">Few-Shot in Practice · Support Replies</Title>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <Prompt label="PROMPT WITH 2 SHOTS">
            Convert the following phrases into polite customer replies:
            <br /><br />
            <b>Customer:</b> “Your service was bad.”<br />
            <b>Reply:</b> “We're really sorry to hear that. We'll do our best to improve!”
            <br /><br />
            <b>Customer:</b> “I got the wrong item.”<br />
            <b>Reply:</b> “Apologies for the mix-up! We'll fix this right away.”
            <br /><br />
            <span className="text-primary font-bold">Customer: “My delivery is late.”</span><br />
            <b>Reply:</b>
          </Prompt>
          <div className="slide-card p-9 bg-primary text-primary-foreground space-y-4">
            <span className="slide-caption opacity-80 uppercase tracking-wider">AI COMPLETION</span>
            <div className="slide-subtitle font-bold">“Hi [Customer Name], I'm really sorry your delivery is late…”</div>
            <p className="slide-caption opacity-90 leading-relaxed">
              Because of the two prior examples, the model immediately adopts the empathetic, apologetic tone and action-oriented closing without further explanation.
            </p>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 36 (PDF Page 36) ---
  {
    title: "Few-Shot Prompting — Tech Interviews",
    notes:
      "المثال التاني للـ Few-shot من الـ PDF: بنطلب أسئلة إنترفيو لمهندس سوفت وير باك إند، وديناله مثال لسؤال تكنيكال ومثال لسؤال بيهيفيورال، فالموديل كمل بنفس التصنيف بدقة.",
    render: (p) => (
      <SlideLayout section="Techniques · Few-Shot Example" page={p}>
        <Title kicker="Role Questions">Few-Shot in Practice · Technical Interviews</Title>
        <Prompt label="STRUCTURED FEW-SHOT PROMPT">
          Generate interview questions for a [Software Developer] role with an emphasis on [backend development].
          <br /><br />
          <b>Example 1:</b> “Can you explain the difference between REST and SOAP APIs?” — <span className="text-primary font-bold">Technical</span><br />
          <b>Example 2:</b> “Describe a situation where you had to optimize the performance of a slow database query.” — <span className="text-primary font-bold">Behavioral</span>
          <br /><br />
          Now create interview questions related to <b>[design patterns]</b> and <b>[database optimization]</b> for the role.
        </Prompt>
      </SlideLayout>
    ),
  },

  // --- SLIDE 37 (PDF Page 37) ---
  {
    title: "Chain of Thought (CoT)",
    notes:
      "أسلوب CoT أو سلاسل التفكير: بنطلب من الموديل يفكر خطوة بخطوة (Let's think step by step). الموديل بيشرح خطوات تفكيره قبل النتيجة، وده بيقلل الأخطاء الحسابية والمنطقية جداً.",
    render: (p) => (
      <SlideLayout section="Techniques · CoT" page={p}>
        <Title kicker="Technique 03">CoT · Chain of Thought</Title>
        <div className="grid grid-cols-[1fr_1.1fr] gap-10 items-center">
          <div className="slide-card p-9 space-y-5">
            <div className="slide-subtitle text-primary font-bold">Step-by-Step Reasoning</div>
            <p className="slide-body text-foreground">
              Structuring prompts in a way that leads the AI through a step-by-step reasoning process, making it “think aloud” before reaching a conclusion.
            </p>
            <p className="slide-caption text-muted-foreground">
              Ideal for mathematical problem-solving, multi-step logic puzzles, architectural trade-offs, and complex planning tasks.
            </p>
          </div>
          <Prompt label="COT TEMPLATE">
            “Explain how you would solve [describe the problem or question].
            <br /><br />
            Start by considering <b>[initial step or factor]</b>, then think about <b>[next step or factor]</b>, and continue through each step until you reach a conclusion.”
          </Prompt>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 38 (PDF Page 38) ---
  {
    title: "Chain of Thought — Practical Example",
    notes:
      "المثال العملي للـ CoT من الـ PDF: زيادة مبيعات هاتف ذكي جديد، مقسمة لخطوات: تحديد الجمهور، المميزات الجذابة، استراتيجيات التسويق، وقنوات البيع والعروض.",
    render: (p) => (
      <SlideLayout section="Techniques · CoT Example" page={p}>
        <Title kicker="Real Case">Chain of Thought in Action · Market Strategy</Title>
        <Prompt label="STEP-BY-STEP PROMPT">
          Outline the steps you would take to increase sales of a new smartphone:
          <br /><br />
          <b>1.</b> Begin by identifying the target market for the smartphone.<br />
          <b>2.</b> Then, think about the key features that would appeal to this market.<br />
          <b>3.</b> Next, consider effective marketing strategies to reach these customers.<br />
          <b>4.</b> Finally, detail potential sales channels and promotional offers that could boost sales.
        </Prompt>
      </SlideLayout>
    ),
  },

  // --- SLIDE 39 (PDF Page 39) ---
  {
    title: "RTF Framework — Overview",
    notes:
      "إطار RTF هو الأشهر والأسهل: حدد الدور Role، المهمة Task، والشكل المطلوب Format. ثلاثي متكامل يضمن لك نتيجة مظبوطة من أول مرة.",
    render: (p) => (
      <SlideLayout section="Frameworks · RTF" page={p}>
        <Title kicker="Framework 01">RTF · Role · Task · Format</Title>
        <p className="slide-body-lg max-w-[1400px]">
          One of the most effective and widely adopted approaches, guiding prompt construction through three foundational pillars:
        </p>
        <div className="rise mt-10 grid grid-cols-3 gap-8">
          <div className="slide-card p-9 border-t-4 border-primary">
            <div className="slide-title-lg text-primary font-bold">R</div>
            <div className="slide-subtitle font-bold mt-2">Role</div>
            <p className="slide-body text-muted-foreground mt-3">
              Defining the specific persona, seniority, or capacity in which the AI model should respond (e.g., Senior Java Architect, Marketing Director).
            </p>
          </div>
          <div className="slide-card p-9 border-t-4 border-primary">
            <div className="slide-title-lg text-primary font-bold">T</div>
            <div className="slide-subtitle font-bold mt-2">Task</div>
            <p className="slide-body text-muted-foreground mt-3">
              Specifying the exact action the AI model is expected to perform with all necessary constraints and context.
            </p>
          </div>
          <div className="slide-card p-9 border-t-4 border-primary">
            <div className="slide-title-lg text-primary font-bold">F</div>
            <div className="slide-subtitle font-bold mt-2">Format</div>
            <p className="slide-body text-muted-foreground mt-3">
              Outlining the desired structure of the response: bullet list, Markdown table, executable code snippet, or JSON object.
            </p>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 40 (PDF Page 40) ---
  {
    title: "RTF Building Blocks",
    notes:
      "قائمة الاختيارات في إطار RTF من الـ PDF: أمثلة للأدوار المتنوعة (CEO, Developer, Lawyer, Recruiter)، وأمثلة للمهام (Code, Email, Ad copy, Outline)، وأشكال المخرجات (List, PDF, Table, Code).",
    render: (p) => (
      <SlideLayout section="Frameworks · RTF Components" page={p}>
        <Title kicker="Anatomy Matrix">RTF Building Blocks Matrix</Title>
        <div className="rise grid grid-cols-3 gap-8">
          <div className="slide-card p-7">
            <div className="slide-caption text-primary font-bold">[ROLE] — ACT AS A...</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["CEO", "Software Developer", "Marketer", "Interviewer", "Analyst", "Teacher", "Mindset Coach", "Lawyer", "Prompt Engineer"].map((r) => (
                <Tag key={r}>{r}</Tag>
              ))}
            </div>
          </div>
          <div className="slide-card p-7">
            <div className="slide-caption text-primary font-bold">[TASK] — EXECUTE A...</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Data Extraction", "Course Outline", "Ad Copy", "Summary", "Social Post", "Bug Audit", "Video Script", "Email Sequence"].map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </div>
          <div className="slide-card p-7">
            <div className="slide-caption text-primary font-bold">[FORMAT] — SHOW AS A...</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Markdown Table", "Code with Comments", "Bullet Points", "JSON Schema", "Numbered List", "Executive Summary"].map((f) => (
                <Tag key={f}>{f}</Tag>
              ))}
            </div>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 41 (PDF Page 41) ---
  {
    title: "RTF in Action — Java Script",
    notes:
      "المثال العملي لـ RTF من الـ PDF صفحة 41: الدور مطور جافا متخصص، المهمة استخراج البيانات من ملفات CSV وتلخيصها في تقرير، الفورمات كود مع تعليقات شارحة لكل خطوة.",
    render: (p) => (
      <SlideLayout section="Frameworks · RTF Example" page={p}>
        <Title kicker="Applied Case">RTF in Action · Java Automation Script</Title>
        <Prompt label="RTF APPLIED PROMPT">
          <span className="text-primary font-bold">[ROLE]:</span> Act as a skilled software developer specializing in Java.<br /><br />
          <span className="text-primary font-bold">[TASK]:</span> Your task is to write a script that automates data extraction from given CSV files and then summarizes the data into a report.<br /><br />
          <span className="text-primary font-bold">[FORMAT]:</span> Format the output as a clean code snippet with detailed comments explaining each step of the process.
        </Prompt>
      </SlideLayout>
    ),
  },

  // --- SLIDE 42 (PDF Page 42) ---
  {
    title: "RISEN Framework",
    notes:
      "إطار RISEN للمهام المعقدة والكبيرة: Role, Instructions, Steps, End goal, Narrowing (القيود). بيفكك المشاريع الضخمة لأجزاء قابلة للتنفيذ بدون تشتت.",
    render: (p) => (
      <SlideLayout section="Frameworks · RISEN" page={p}>
        <Title kicker="Framework 02">RISEN Framework</Title>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div className="slide-card p-9 space-y-4">
            <div className="slide-subtitle text-primary font-bold">Breaking Down Multi-Layered Tasks</div>
            <p className="slide-body text-foreground">
              Designed to structure complex or constrained assignments into actionable components, ideal for research, business plans, and long-form writing.
            </p>
            <div className="grid grid-cols-5 gap-3 pt-4 text-center">
              {[
                ["R", "Role"],
                ["I", "Instructions"],
                ["S", "Steps"],
                ["E", "End goal"],
                ["N", "Narrowing"],
              ].map(([k, name]) => (
                <div key={k} className="rounded-xl bg-muted p-3">
                  <div className="text-primary font-bold text-[22px]">{k}</div>
                  <div className="text-[14px] text-muted-foreground">{name}</div>
                </div>
              ))}
            </div>
          </div>
          <Prompt label="RISEN TEMPLATE">
            <b>Role:</b> [Insert desired persona]<br />
            <b>Main Task:</b> [Insert core objective]<br />
            <b>Steps:</b> [Numbered execution sequence]<br />
            <b>Goal:</b> [Ultimate metric or intent]<br />
            <b>Constraints:</b> [Narrowing boundaries & rules]
          </Prompt>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 43 (PDF Page 43) ---
  {
    title: "RISEN in Action — Marketing Strategy",
    notes:
      "المثال العملي لـ RISEN من الـ PDF: الدور خبير استراتيجي تسويق، المهمة وضع استراتيجية لمنتج منزلي صديق للبيئة، الخطوات محددة بالتفصيل، والقيود التركيز على المستهلك المهتم بالاستدامة.",
    render: (p) => (
      <SlideLayout section="Frameworks · RISEN Example" page={p}>
        <Title kicker="Applied Case">RISEN in Action · Eco-Friendly Strategy</Title>
        <Prompt label="STRUCTURED RISEN PROMPT">
          Act as a <b>[Marketing Strategist]</b>. Develop a <b>[comprehensive marketing strategy]</b> for a new eco-friendly household product.
          <br /><br />
          • Begin by <b>identifying the target audience</b> and their preferences.<br />
          • Move on to <b>creating a messaging strategy</b> that aligns with their values.<br />
          • Next, <b>choose the most effective marketing channels</b>.<br />
          • Finally, <b>outline a launch plan</b> with a timeline and key activities.<br /><br />
          <span className="text-primary font-bold">Constraint (Narrowing):</span> Ensure the strategy focuses specifically on eco-conscious consumers and emphasizes sustainability.
        </Prompt>
      </SlideLayout>
    ),
  },

  // --- SLIDE 44 (PDF Page 44) ---
  {
    title: "Rephrase and Respond (RaR)",
    notes:
      "تقنية RaR الحديثة: بنطلب من الموديل أولاً يعيد صياغة السؤال ويوضحه ويفكك أي غموض، وبعد كدا يجاوب عليه. بتكمل أسلوب الـ CoT وبترفع دقة النماذج بشكل كبير.",
    render: (p) => (
      <SlideLayout section="Advanced Techniques" page={p}>
        <Title kicker="Technique 04">Rephrase and Respond (RaR)</Title>
        <div className="grid grid-cols-2 gap-10">
          <div className="slide-card p-9 space-y-5">
            <div className="slide-subtitle text-primary font-bold">Bridging the Understanding Gap</div>
            <p className="slide-body text-foreground">
              A prompting technique that enhances LLM performance by allowing the model to <b>rephrase and expand the prompt</b> before generating its final response.
            </p>
            <p className="slide-caption text-muted-foreground">
              Complementary to Chain of Thought (CoT); combining both techniques provides the highest reasoning accuracy.
            </p>
          </div>
          <div className="space-y-5">
            <Card>
              <div className="slide-caption text-primary font-bold">STEP 1 · REPHRASE</div>
              <p className="slide-body mt-2">
                The LLM analyzes the prompt, clarifies implicit ambiguities, breaks down complex requirements, and restates the goal.
              </p>
            </Card>
            <Card>
              <div className="slide-caption text-primary font-bold">STEP 2 · RESPOND</div>
              <p className="slide-body mt-2">
                Based on both the original query and its own clarified rephrased version, the model generates the final verified answer.
              </p>
            </Card>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 45 (PDF Page 45) ---
  {
    title: "Emotion Prompting Overview",
    notes:
      "أسلوب Emotion Prompting: إضافة عبارات عاطفية أو محفزة زي 'ده مهم جداً لمستقبلي المهني'. دراسات الأبحاث أثبتت إنها بتخلي الموديل يركز ويجيب نتائج أدق لأنها مأخوذة من أنماط لغوية بشرية عالية الأهمية.",
    render: (p) => (
      <SlideLayout section="Advanced Techniques" page={p}>
        <Title kicker="Technique 05">Emotion Prompting · Overview</Title>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div className="slide-card p-9 space-y-5">
            <div className="slide-subtitle text-primary font-bold">Adding Psychological Stimuli to Prompts</div>
            <p className="slide-body text-foreground">
              A technique that incorporates emotional and motivational cues into prompts given to LLMs (e.g., “This is very important to my career”).
            </p>
            <div className="border-l-4 border-primary pl-5">
              <div className="slide-body font-bold text-primary">How It Works</div>
              <div className="slide-caption text-muted-foreground mt-1">
                Rooted in psychological studies on human expectancy, confidence, and urgency. In LLMs, these cues activate attention vectors associated with high-stakes, meticulously checked answers.
              </div>
            </div>
          </div>
          <div className="slide-card p-9 bg-primary text-primary-foreground space-y-4">
            <span className="slide-caption opacity-80 uppercase tracking-wider">RESEARCH FINDING</span>
            <div className="slide-subtitle font-bold">Emotional Stimuli Boost Performance</div>
            <p className="slide-caption opacity-90 leading-relaxed mt-2">
              Appending motivational cues has been proven in benchmark papers to yield measurable gains in accuracy, detail, and adherence to instructions.
            </p>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 46 (PDF Page 46) ---
  {
    title: "Motivational & Emotional Language",
    notes:
      "الأمثلة الخمسة اللي في الـ PDF: 1) خد نفس عميق وفكر خطوة بخطوة، 2) ده مهم جداً لمستقبلي المهني، 3) هديلك 20 دولار مكافأة، 4) هل أنت متأكد بنسبة 100%؟، 5) اعتز بشغلك وابذل أقصى ما عندك.",
    render: (p) => (
      <SlideLayout section="Advanced Techniques" page={p}>
        <Title kicker="Practical Phrases">Enhancing Output with Motivating Language</Title>
        <div className="rise space-y-4">
          {[
            "“Take a deep breath, and let's think step by step.”",
            "“This is very important for my career and project evaluation.”",
            "“I will generously reward you with a $20 tip for an outstanding answer.”",
            "“Are you absolutely certain? Is this your definitive response? It could be beneficial to review once more.”",
            "“Embrace your work with pride and exert your utmost effort. Have faith in your capabilities and aim for excellence.”",
          ].map((phrase, i) => (
            <div key={i} className="slide-card p-6 flex items-center gap-6">
              <span className="slide-mono slide-body text-primary font-bold">0{i + 1}</span>
              <span className="slide-body italic font-semibold">{phrase}</span>
            </div>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 47 (PDF Page 47) ---
  {
    title: "Prompt Engineering Cheatsheet",
    notes:
      "ملخص أطر العمل وسر النجاح: وضوح الهدف، ذكر السياق، طلب الإخراج خطوة بخطوة، وتحديد الجمهور والشكل النهائي.",
    render: (p) => (
      <SlideLayout section="Reference Tools" page={p}>
        <Title kicker="Summary Frameworks">Prompt Engineering Cheatsheets</Title>
        <div className="rise grid grid-cols-4 gap-6">
          <Card>
            <div className="slide-caption text-primary font-bold">ACTION</div>
            <div className="slide-body font-bold mt-2">Define Clear Intent</div>
            <p className="slide-caption text-muted-foreground mt-2">State the exact task, verb, and core deliverable required.</p>
          </Card>
          <Card>
            <div className="slide-caption text-primary font-bold">PURPOSE</div>
            <div className="slide-body font-bold mt-2">Mention Your Goal</div>
            <p className="slide-caption text-muted-foreground mt-2">Explain the downstream business or learning objective.</p>
          </Card>
          <Card>
            <div className="slide-caption text-primary font-bold">CONTEXT</div>
            <div className="slide-body font-bold mt-2">Supply Background</div>
            <p className="slide-caption text-muted-foreground mt-2">Include constraints, audience seniority, and data snippets.</p>
          </Card>
          <Card>
            <div className="slide-caption text-primary font-bold">EXAMPLES</div>
            <div className="slide-body font-bold mt-2">Give Target Samples</div>
            <p className="slide-caption text-muted-foreground mt-2">Demonstrate desired input-output formats to ensure consistency.</p>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 48 (PDF Page 48) ---
  {
    title: "10 General Prompting Tips",
    notes:
      "عشر نصائح ذهبية من صفحة 48 في الـ PDF: استخدم أحدث موديل، حط التعليمات في الأول، حدد التفاصيل والشكل، تجنب الكلمات الحشوية، اديله سياق وأمثلة، خليك مكرر ومجرب، وقوله يعمل إيه بدل ما تقوله ميعملش إيه.",
    render: (p) => (
      <SlideLayout section="Best Practices" page={p}>
        <Title kicker="Field Guide">10 General Prompting Tips</Title>
        <div className="rise grid grid-cols-2 gap-x-10 gap-y-4 text-[19px]">
          {[
            "1. Use the latest model (GPT-4o, Claude 3.5 Sonnet, etc.).",
            "2. Put instructions at the beginning and use ### or \"\"\" to separate context.",
            "3. Be specific, descriptive and detailed about context, length, and style.",
            "4. Reduce “fluffy” and imprecise descriptions.",
            "5. Provide rich background context to guide domain depth.",
            "6. Articulate the desired output format through clear examples.",
            "7. Use few-shot demonstrations for strict formatting or sentiment.",
            "8. Take an iterative approach: refine, test variations, and build upon outputs.",
            "9. Say what TO DO instead of just what NOT to do.",
            "10. Code generation: use leading words and specify language & library versions.",
          ].map((tip, i) => (
            <div key={i} className="slide-card p-4 flex items-center gap-4">
              <span className="slide-body">{tip}</span>
            </div>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 49 (PDF Page 49) ---
  {
    title: "Part 6 — Privacy & Limitations",
    notes: "الانتقال للقسم السادس: خصوصية البيانات ومحدودية نماذج الذكاء الاصطناعي.",
    render: (p) => SectionSlide(p, "06", "Privacy & Limitations", "Ensuring safe, ethical, and secure integration of AI tools."),
  },

  // --- SLIDE 50 (PDF Page 50) ---
  {
    title: "Data Security & Privacy Guidelines",
    notes:
      "خمس قواعد أمان هامة جداً من صفحة 50 في الـ PDF: 1) خليك واعي بالداتا اللي بتشاركها ومتكتبش أسرار الشركة، 2) متثقش في المخرجات ثقة عمياء وراجعها دايماً، 3) اعرف حدود الموديل والأخطاء المحتملة، 4) اقرأ سياسة الخصوصية، 5) استخدم أدوات من شركات موثوقة.",
    render: (p) => (
      <SlideLayout section="Security Guidelines" page={p}>
        <Title kicker="Rules to Consider">Data Security & Privacy Guidelines</Title>
        <div className="rise grid grid-cols-3 gap-8">
          <Card>
            <div className="slide-subtitle text-primary">Mind What You Share</div>
            <p className="slide-caption text-muted-foreground mt-3">
              Many tools train on prompt inputs. Never share credentials, private customer data, proprietary source code, or confidential company strategy.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">Never Trust Output Blindly</div>
            <p className="slide-caption text-muted-foreground mt-3">
              LLMs hallucinate plausible-sounding falsehoods. Always verify factual claims, code logic, library methods, and calculations before deployment.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">Reputable Tools & Policies</div>
            <p className="slide-caption text-muted-foreground mt-3">
              Read terms of service, verify enterprise zero-data-retention agreements, and rely on established providers with rigorous safety guardrails.
            </p>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 51 (PDF Page 51) ---
  {
    title: "Part 7 — What's Next?",
    notes: "الانتقال للقسم الأخير: التطبيق العملي والخطوات القادمة.",
    render: (p) => SectionSlide(p, "07", "What's Next?", "Translating theory into practice with hands-on lab challenges."),
  },

  // --- SLIDE 52 (PDF Page 52) ---
  {
    title: "Hands-on Lab",
    notes: "سلايد انتقال للاب التفاعلي العملي: حان دور الطلاب للتطبيق الآن!",
    render: (p) => SectionSlide(p, "LAB", "Hands-on Workshop", "It’s your turn to design, test, and refine prompts."),
  },

  // --- SLIDE 53 (PDF Page 53) ---
  {
    title: "Lab: Build a Travel Planner Assistant",
    notes:
      "اللاب العملي من صفحة 53 في الـ PDF: مطلوب تصميم مساعد ذكاء اصطناعي لتخطيط الرحلات. المخرجات: 3 برومبتس متجربة (zero-shot, few-shot, refined)، نماذج للإجابات، وملخص للتجربة.",
    render: (p) => (
      <SlideLayout section="Hands-on Challenge" page={p}>
        <Title kicker="Practical Assignment">Lab · Build a Travel Planner AI Assistant</Title>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div className="slide-card p-9 space-y-5">
            <div className="slide-subtitle text-primary font-bold">Objective & Team Tasks</div>
            <p className="slide-body text-foreground">
              Design a prompt-based AI assistant that helps users plan a personalized short vacation with structured, engaging recommendations.
            </p>
            <ul className="space-y-3 slide-caption text-muted-foreground list-disc list-inside">
              <li><b>1. Define a user need:</b> cultural exploration, beach getaway, budget trip, or food adventure.</li>
              <li><b>2. Test prompt iterations:</b> zero-shot prompt vs. few-shot vs. structured RTF framework.</li>
              <li><b>3. Establish output constraints:</b> day-by-day table, budget tier, and transit tips.</li>
            </ul>
          </div>
          <div className="slide-card p-9 bg-primary text-primary-foreground space-y-4">
            <span className="slide-caption opacity-80 uppercase tracking-wider">DELIVERABLES REQUIRED</span>
            <div className="slide-subtitle font-bold">What to Submit</div>
            <ul className="space-y-3 slide-caption opacity-95 list-disc list-inside mt-3">
              <li>3 tested and iterated prompts (Zero-shot, Few-shot, Refined).</li>
              <li>Actual AI output samples for each prompt.</li>
              <li>Short reflection on what worked best and why.</li>
              <li>Visual summary or live demo.</li>
            </ul>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 54 (PDF Page 54) ---
  {
    title: "Recommended Courses & Pathways",
    notes:
      "الكورسات الموصى بها في الـ PDF صفحة 54: كورس Exploring Gen-AI على منصة مهارة تك، كورس كورتسيرا Advanced Prompt Engineering، كورس DeepLearning.AI لمطوري بايثون، وكورس Gen-AI أدوات المطور العصري.",
    render: (p) => (
      <SlideLayout section="Continued Learning" page={p}>
        <Title kicker="Resources">Recommended Courses & Roadmaps</Title>
        <div className="rise grid grid-cols-2 gap-8">
          <Card>
            <span className="slide-caption text-primary font-bold">MAHARATECH · 2294</span>
            <div className="slide-subtitle font-bold mt-2">Exploring Generative AI: Tools & Trends</div>
            <p className="slide-caption text-muted-foreground mt-3">
              Foundational overview of generative AI tools, practical industry use cases, and emerging future trends.
            </p>
          </Card>
          <Card>
            <span className="slide-caption text-primary font-bold">COURSERA</span>
            <div className="slide-subtitle font-bold mt-2">Advanced Prompt Engineering for Everyone</div>
            <p className="slide-caption text-muted-foreground mt-3">
              Deep dive into multi-step reasoning, persona generation, and prompt optimization strategies.
            </p>
          </Card>
          <Card>
            <span className="slide-caption text-primary font-bold">DEEPLEARNING.AI · MUST</span>
            <div className="slide-subtitle font-bold mt-2">ChatGPT Prompt Engineering for Developers</div>
            <p className="slide-caption text-muted-foreground mt-3">
              Taught by Isa Fulford & Andrew Ng. Programmatic prompting with OpenAI API and structured evaluations.
            </p>
          </Card>
          <Card>
            <span className="slide-caption text-primary font-bold">MAHARATECH · 2299 · MUST</span>
            <div className="slide-subtitle font-bold mt-2">Gen-AI: Tools for the Modern Developer</div>
            <p className="slide-caption text-muted-foreground mt-3">
              Applying AI assistants directly into programming workflows, unit test creation, and debugging.
            </p>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 55 (PDF Page 55) ---
  {
    title: "Essential Skills: ChatGPT for Developers",
    notes:
      "الكورس الأهم لمطوري البرمجيات: من منصة DeepLearning.AI يقدمه أندرو إنج وإيسا فولفورد. بيركز على استخدام الـ API برمجياً مع بايثون وبناء تطبيقات حقيقية.",
    render: (p) => (
      <SlideLayout section="DeepLearning.AI" page={p}>
        <Title kicker="Core Engineer Skill">ChatGPT Prompt Engineering for Developers</Title>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div className="slide-card p-9 space-y-5">
            <div className="slide-subtitle text-primary font-bold">learn.deeplearning.ai</div>
            <p className="slide-body text-foreground">
              A developer-centric masterclass on leveraging Large Language Models programmatically using the OpenAI API in Python.
            </p>
            <ul className="space-y-3 slide-caption text-muted-foreground list-disc list-inside">
              <li>Principles of prompting: clear instructions vs giving the model time to think.</li>
              <li>Iterative prompt development workflows for software production.</li>
              <li>Summarizing, inferring sentiment, transforming text, and expanding ideas.</li>
              <li>Building a custom domain chatbot from scratch.</li>
            </ul>
          </div>
          <div className="slide-card p-9 bg-primary text-primary-foreground space-y-4">
            <div className="slide-caption opacity-80 uppercase tracking-wider">REQUIRED COURSE</div>
            <div className="slide-title">Master the API</div>
            <p className="slide-caption opacity-90 leading-relaxed mt-3">
              Essential foundation for every engineer aiming to integrate AI agents and RAG into real-world software products.
            </p>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 56 (PDF Page 56) ---
  {
    title: "Final Wrap-up & Q&A",
    notes:
      "ختام العرض وفتح باب الأسئلة. شجع الطلاب إن الذكاء الاصطناعي مش بديل للمطور الشاطر، هو القوة الضاربة اللي بتضاعف إنتاجيته وإبداعه، وتوجيه الشكر لـ ITI والحضور.",
    render: (p) => (
      <SlideLayout tone="red" page={p}>
        <div className="flex h-full flex-col justify-between py-12">
          <div>
            <span className="slide-kicker text-white/80">Coursera Pathway & Next Milestones</span>
            <h2 className="slide-title-lg text-white mt-4">Continuous Learning is Key</h2>
            <p className="slide-body-lg text-white/90 max-w-[1200px] mt-6">
              coursera.org/learn/advanced-prompt-engineering-for-everyone
            </p>
          </div>
          <div className="slide-card bg-white/10 backdrop-blur-md p-10 border border-white/20 text-white rounded-[32px]">
            <div className="slide-subtitle font-bold">“AI won’t replace you. An engineer using AI will.”</div>
            <p className="slide-body opacity-90 mt-3">
              Master the prompts, understand the models, and build solutions that elevate human potential.
            </p>
          </div>
          <div className="flex items-center justify-between text-white/80 slide-mono text-[20px]">
            <span>Information Technology Institute (ITI)</span>
            <span>Thank You & Happy Prompting!</span>
          </div>
        </div>
      </SlideLayout>
    ),
  },
];
