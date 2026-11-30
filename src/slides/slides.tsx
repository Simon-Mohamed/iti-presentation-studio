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
  // --- SLIDE 01 (Cover) ---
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
          <div className="slide-caption slide-mono mt-10 opacity-80">
            Prepared & Delivered by · Eng. Hany Saad
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 02 (Agenda) ---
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

  // --- SLIDE 03 (MaharaTech Resources) ---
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

  // --- SLIDE 04 (Why are we here?) ---
  {
    title: "Why are we here?",
    notes:
      "اقف عند الجملة دي شوية: الـ AI مش هيعمل المعجزات لوحده، هو محتاج 'Human Touch' عشان يوجّهه ويقيمه. دي رسالة الدورة كلها.",
    render: (p) => (
      <SlideLayout section="Context" page={p}>
        <div className="flex h-full flex-col justify-center">
          <div className="slide-kicker text-primary">The big idea</div>
          <h2 className="slide-title-lg max-w-[1600px] leading-tight">
            “It’s the <span className="hl font-bold">Human Touch</span> that powers Generative AI success.”
          </h2>
          <p className="slide-body-lg mt-12 max-w-[1100px] text-muted-foreground">
            Tools without direction produce noise. A developer with good prompts produces software.
          </p>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 05 (Part 1 Section) ---
  {
    title: "Part 1 — From AI to GenAI",
    notes: "الجزء الأول: من أول فكرة الذكاء الاصطناعي لحد ما وصلنا للموديلز اللي بتولّد كلام وصور وكود.",
    render: (p) => SectionSlide(p, "01", "From AI to GenAI", "How we got here, and why it feels different this time."),
  },

  // --- SLIDE 06 (Evolution of AI) ---
  {
    title: "Evolution of AI",
    notes:
      "اشرح الـ 4 مراحل بسرعة: القواعد في الخمسينات، التعلم الإحصائي في الثمانينات، الديب ليرنينج في 2010، والنقلة الكبيرة في 2017 مع الـ Transformers.",
    render: (p) => (
      <SlideLayout section="A brief history" page={p}>
        <Title kicker="Evolution">How AI evolved into generative AI</Title>
        <div className="rise grid grid-cols-4 gap-6">
          {[
            ["1950s – 1970s", "Rules & Logic", "Symbolic AI, chess engines, hard-coded knowledge"],
            ["1980s – 2000s", "Machine Learning", "Learning from data, statistical models, spam filters"],
            ["2010 – 2017", "Deep Learning", "Neural networks, image recognition, AlphaGo"],
            ["2017 – Present", "Generative AI", "Transformers, LLMs, multimodality, creation"],
          ].map(([y, t, d]) => (
            <Card key={y}>
              <div className="slide-mono slide-caption text-primary">{y}</div>
              <div className="slide-subtitle mt-4">{t}</div>
              <div className="slide-caption mt-3 text-muted-foreground">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 07 (Myth vs Reality) ---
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

  // --- SLIDE 08 (AI vs ML vs DL vs GenAI) ---
  {
    title: "AI vs ML vs DL vs GenAI",
    notes:
      "شبهها بدوائر جوة بعض: AI المظلة الكبيرة، جواه ML، جواه DL، وأحدث طبقة هي GenAI. اطلب من حد فيهم يقول مثال على كل طبقة.",
    render: (p) => (
      <SlideLayout section="Terminology" page={p}>
        <Title kicker="Hierarchy">AI vs ML vs DL vs Generative AI</Title>
        <div className="rise grid grid-cols-4 gap-6">
          {[
            ["AI", "Artificial Intelligence", "Any machine that simulates human intelligence.", "Rule engines, chess bots"],
            ["ML", "Machine Learning", "Systems that learn patterns from data without being explicitly programmed.", "Spam filters, recommenders"],
            ["DL", "Deep Learning", "Neural networks with many layers inspired by the human brain.", "Face ID, self-driving vision"],
            ["GenAI", "Generative AI", "Deep learning models that generate new, original content.", "ChatGPT, Claude, Midjourney"],
          ].map(([k, t, d, ex]) => (
            <Card key={k} className="flex flex-col justify-between">
              <div>
                <span className="slide-caption rounded-full bg-primary/10 px-3 py-1 font-bold text-primary">{k}</span>
                <div className="slide-subtitle mt-4">{t}</div>
                <div className="slide-caption mt-3 text-muted-foreground">{d}</div>
              </div>
              <div className="slide-caption mt-6 border-t border-border pt-4 text-muted-foreground">
                <span className="font-bold">e.g.</span> {ex}
              </div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 09 (What is Generative AI?) ---
  {
    title: "What is Generative AI?",
    notes:
      "الفرق الجوهري: الذكاء التقليدي كان بيحلل (Discriminative) — يقولك دي قطة ولا كلب. التوليدي (Generative) بيرسم القطة من الصفر.",
    render: (p) => (
      <SlideLayout section="Definition" page={p}>
        <Title kicker="Core concept">What makes Generative AI special?</Title>
        <p className="slide-body-lg max-w-[1500px]">
          Traditional AI <span className="hl font-bold">analyses</span> existing data. Generative AI{" "}
          <span className="hl font-bold">creates brand-new content</span>: text, code, audio, images and video.
        </p>
        <div className="rise mt-14 grid grid-cols-4 gap-8">
          {[
            ["Text", "Articles, summaries, emails, essays"],
            ["Code", "Functions, bug fixes, SQL, tests"],
            ["Visuals", "Illustrations, photos, UI designs, video"],
            ["Audio", "Voice clones, music, sound effects"],
          ].map(([t, d]) => (
            <Card key={t}>
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body mt-3 text-muted-foreground">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 10 (How an LLM thinks) ---
  {
    title: "How an LLM thinks",
    notes:
      "فكرة الـ Next-token prediction: الموديل مش بيفكر زينا، هو بيتوقع الكلمة الجاية بناءً على اللي فات. شبهها بالاقتراحات اللي بتظهر فوق الكيبورد على الموبايل، بس على مستوى مليارات الكلمات.",
    render: (p) => (
      <SlideLayout section="Under the hood" page={p}>
        <Title kicker="How it works">Predicting the next word, billions of times</Title>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-12">
          <div className="slide-card space-y-6 p-10">
            <div className="slide-body text-muted-foreground">Given the input:</div>
            <div className="slide-title">“The cat sat on the …”</div>
            <div className="slide-body text-muted-foreground">The model predicts probabilities:</div>
            <div className="space-y-3">
              {[
                ["mat", "82%", true],
                ["rug", "11%", false],
                ["couch", "5%", false],
                ["moon", "0.01%", false],
              ].map(([w, prob, top]) => (
                <div key={w as string} className="flex items-center justify-between border-b border-border py-2">
                  <span className={`slide-body ${top ? "font-bold text-primary" : ""}`}>{w}</span>
                  <span className="slide-mono slide-body text-muted-foreground">{prob}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <div className="slide-subtitle font-bold">It has no beliefs</div>
              <p className="slide-body mt-2 text-muted-foreground">
                It doesn't "know" what a cat is. It knows what words typically follow other words in its training data.
              </p>
            </div>
            <div>
              <div className="slide-subtitle font-bold">Context window = working memory</div>
              <p className="slide-body mt-2 text-muted-foreground">
                Everything the model produces is conditioned on the prompt and the conversation so far.
              </p>
            </div>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 11 (Benefits & use cases) ---
  {
    title: "Benefits & use cases",
    notes:
      "اسألهم: مين جرّب يخليه يكتب كود؟ مين ترجم بيه؟ استعرض الـ 4 فئات: تسريع الشغل، التفكير المشترك، التعلم المخصص، والتكامل مع الأنظمة.",
    render: (p) => (
      <SlideLayout section="Why it matters" page={p}>
        <Title kicker="Value">Where GenAI creates real value</Title>
        <div className="rise grid grid-cols-2 gap-8">
          {[
            ["Speed up repetitive work", "Summaries, boilerplate code, drafting emails, unit tests, translating docs."],
            ["Thinking partner", "Brainstorming edge cases, debugging tricky errors, reviewing code before PR."],
            ["Personalised learning", "Explaining complex concepts at your level, generating exercises, role-playing."],
            ["System integration", "Building AI into apps via APIs: smart search, copilots, autonomous workflows."],
          ].map(([t, d]) => (
            <Card key={t}>
              <div className="slide-subtitle font-bold text-primary">{t}</div>
              <p className="slide-body mt-4 text-muted-foreground">{d}</p>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 12 (Who should learn) ---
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

  // --- SLIDE 13 (Will AI Replace Jobs & Stats) ---
  {
    title: "Will AI Replace Jobs? & Workforce Stats",
    notes:
      "السؤال الأهم: الذكاء الاصطناعي مش هيستبدلك، لكن اللي بيستخدمه هيستبدل اللي مش بيستخدمه. إحصائيات مايكروسوفت: 75% من الموظفين بيستخدموه، وزيادة إنتاجية 66% حسب نيلسن نورمان.",
    render: (p) => (
      <SlideLayout section="Workforce Reality" page={p}>
        <Title kicker="The Big Question">Will AI Replace Jobs or Employees?</Title>
        <div className="rise grid grid-cols-3 gap-8">
          <div className="slide-card p-9 text-center space-y-4">
            <div className="slide-title-lg text-primary font-bold">75%</div>
            <div className="slide-body font-bold">Knowledge Workers</div>
            <p className="slide-caption text-muted-foreground">
              Already leverage generative AI in daily corporate workflows to meet growing project demands. (Microsoft / LinkedIn)
            </p>
          </div>
          <div className="slide-card p-9 text-center space-y-4">
            <div className="slide-title-lg text-primary font-bold">79%</div>
            <div className="slide-body font-bold">Business Leaders</div>
            <p className="slide-caption text-muted-foreground">
              Agree adoption is essential to stay competitive; 66% wouldn't hire candidates lacking AI skills.
            </p>
          </div>
          <div className="slide-card p-9 text-center space-y-4">
            <div className="slide-title-lg text-primary font-bold">+66%</div>
            <div className="slide-body font-bold">Productivity Surge</div>
            <p className="slide-caption text-muted-foreground">
              Nielsen Norman Group research shows knowledge workers finish assignments 66% faster with generative copilots.
            </p>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 14 (Using AI responsibly) ---
  {
    title: "Using AI responsibly",
    notes:
      "نقطة جوهرية: متسلمش دماغك للـ AI. للطالب: اسأله يفهّمك، مش يحل الواجب بدالك. للمبرمج في الشغل: اوعى تحط كود سري أو مفاتيح API.",
    render: (p) => (
      <SlideLayout section="Responsibility" page={p}>
        <Title kicker="Ethics & good habits">How to use AI responsibly</Title>
        <div className="rise grid grid-cols-2 gap-10">
          <div className="slide-card space-y-6 p-10">
            <div className="slide-subtitle text-primary font-bold">As a trainee / student</div>
            <ul className="space-y-4 slide-body text-muted-foreground">
              <li>• Use it to explain, not to copy-paste.</li>
              <li>• Ask: “Why did you choose this approach?”</li>
              <li>• Try solving the problem first, then compare.</li>
              <li>• If you can't explain the code, don't submit it.</li>
            </ul>
          </div>
          <div className="slide-card space-y-6 p-10">
            <div className="slide-subtitle text-primary font-bold">As a working professional</div>
            <ul className="space-y-4 slide-body text-muted-foreground">
              <li>• Never paste API keys, passwords, or customer data.</li>
              <li>• Review code for security flaws before commit.</li>
              <li>• Verify facts, citations, and library versions.</li>
              <li>• Respect company AI policies and copyright.</li>
            </ul>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 15 (Part 2 Section) ---
  {
    title: "Part 2 — Key terminology",
    notes: "الجزء التاني: مصطلحات لازم تعرفها زي اسمك لو هتشتغل في المجال ده.",
    render: (p) => SectionSlide(p, "02", "Key terminology", "The vocabulary every developer must know."),
  },

  // --- SLIDE 16 (LLM, Prompt, Completion, Tokens) ---
  {
    title: "LLM, Prompt, Completion, Tokens",
    notes:
      "عرّف الـ 4 مصطلحات الأساسية: LLM هو الموديل، Prompt هو سؤالك، Completion هو رده، Tokens هي العملة اللي بيحسب بيها كلامك وفلوس الـ API.",
    render: (p) => (
      <SlideLayout section="The basics" page={p}>
        <Title kicker="Terminology">The 4 core terms</Title>
        <div className="rise grid grid-cols-2 gap-8">
          {[
            ["LLM", "Large Language Model", "A neural network trained on vast text data to understand and generate human-like language."],
            ["Prompt", "The input", "The instruction, question, or context you give to the model."],
            ["Completion", "The output", "The text generated by the model in response to your prompt."],
            ["Tokens", "The basic unit", "Pieces of words the model reads and writes. ~1,000 tokens ≈ 750 English words."],
          ].map(([k, sub, d]) => (
            <Card key={k}>
              <div className="slide-mono slide-caption text-primary">{k}</div>
              <div className="slide-subtitle mt-2">{sub}</div>
              <div className="slide-body mt-3 text-muted-foreground">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 17 (Tokens in action) ---
  {
    title: "Tokens in action",
    notes:
      "مثال عملي: الجملة القصيرة دي 'ChatGPT is smart' بتتقسم لـ 4 tokens. الإنجليزي أرخص من العربي في الـ Tokens لأن الكلمات العربية بتتقسم لأجزاء أكتر.",
    render: (p) => (
      <SlideLayout section="Tokens" page={p}>
        <Title kicker="Practical example">How text is tokenised</Title>
        <div className="space-y-8">
          <div className="slide-card p-10">
            <div className="slide-body text-muted-foreground">Input sentence:</div>
            <div className="slide-title mt-2">“ChatGPT is smart”</div>
            <div className="mt-8 flex gap-4">
              {["Chat", "G", "PT", " is", " smart"].map((t) => (
                <span key={t} className="rounded-2xl border-2 border-primary bg-primary/10 px-6 py-4 slide-mono slide-subtitle">
                  {t}
                </span>
              ))}
            </div>
            <div className="slide-caption mt-6 text-muted-foreground">
              = 5 tokens for 3 words. Punctuation, whitespace, and non-English scripts often use more tokens.
            </div>
          </div>
          <div className="grid grid-cols-3 gap-6">
            <Card>
              <div className="slide-caption text-primary font-bold">PRICING</div>
              <div className="slide-body mt-2">APIs bill per million input & output tokens.</div>
            </Card>
            <Card>
              <div className="slide-caption text-primary font-bold">LIMITS</div>
              <div className="slide-body mt-2">Each model has a max context length (e.g. 128k, 1M).</div>
            </Card>
            <Card>
              <div className="slide-caption text-primary font-bold">LANGUAGES</div>
              <div className="slide-body mt-2">Arabic uses more tokens per word than English.</div>
            </Card>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 18 (Emerging technologies) ---
  {
    title: "Emerging technologies",
    notes:
      "تطورات مهمة تعدي الشات العادي: Multimodal يعني بيفهم صوت وصورة وفيديو، RAG يعني بيربط الموديل ببيانات شركتك، و Agents بتنفذ مهام متعددة لوحدها.",
    render: (p) => (
      <SlideLayout section="Beyond plain text" page={p}>
        <Title kicker="Frontier">Emerging technologies in GenAI</Title>
        <div className="rise grid grid-cols-3 gap-8">
          {[
            ["Multimodal", "Vision, audio, video", "Models now process images, hear voice in real time, and generate video from text."],
            ["RAG", "Retrieval-Augmented Gen.", "Connecting the LLM to private company data so it answers from internal docs, not memory."],
            ["Agents", "Autonomous loops", "Models that can use tools (search web, run code, call APIs) to complete multi-step goals."],
          ].map(([t, sub, d]) => (
            <Card key={t}>
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body font-bold text-muted-foreground">{sub}</div>
              <p className="slide-body mt-4 text-muted-foreground">{d}</p>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 19 (Sora Model) ---
  {
    title: "Sora: Text-to-Video Model",
    notes:
      "Sora نموذج توليد الفيديو الثوري من OpenAI: بيقدر ينشئ فيديوهات واقعية ومبتكرة بدقة عالية جداً ولمدة دقيقة كاملة بناءً على وصف نصي فقط. https://openai.com/sora/",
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
              <li>Generates up to 60 seconds of high-definition video from text instructions.</li>
              <li>Understands physics and how objects exist and interact in real space.</li>
              <li>Maintains character persistence across multiple shots and camera angles.</li>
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

  // --- SLIDE 20 (Reasoning models & AI agents) ---
  {
    title: "Reasoning models & AI agents",
    notes:
      "النماذج الحديثة زي OpenAI o1 و Claude بتفكر قبل ما تجاوب (Chain of Thought ضمني). والـ Agents بتقدر تستخدم tools وتنفذ أوامر في المتصفح وسيرفرات الكود.",
    render: (p) => (
      <SlideLayout section="Advanced" page={p}>
        <Title kicker="The new wave">Reasoning models & Agents</Title>
        <div className="grid grid-cols-2 gap-10">
          <Card>
            <div className="slide-subtitle text-primary">Reasoning models (e.g. o1, o3)</div>
            <p className="slide-body mt-4 text-muted-foreground">
              Instead of answering instantly, they "think" through multiple steps before generating a response.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Tag>Maths & logic</Tag>
              <Tag>Architecture design</Tag>
              <Tag>Competitive programming</Tag>
            </div>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">AI agents</div>
            <p className="slide-body mt-4 text-muted-foreground">
              An LLM inside a loop: perceives the environment, chooses a tool, executes it, observes the result, repeats until done.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Tag>Browser use</Tag>
              <Tag>Bash execution</Tag>
              <Tag>Multi-file edits</Tag>
            </div>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 21 (Part 3 Section) ---
  {
    title: "Part 3 — Models & tools",
    notes: "الجزء التالت: استعراض الخريطة الكاملة للأدوات اللي بنستخدمها في سوق العمل حالياً.",
    render: (p) => SectionSlide(p, "03", "Models & tools", "Who makes what, and which tool to pick for the job."),
  },

  // --- SLIDE 22 (Chat-based AI tools) ---
  {
    title: "Chat-based AI tools",
    notes:
      "المقارنة بين الكبار: ChatGPT الأشهر والأكثر تنوعاً، Claude الأقوى في الكود والنصوص الطويلة، Gemini الأفضل في السياق الضخم مع جوجل، و DeepSeek المفتوح والاقتصادي.",
    render: (p) => (
      <SlideLayout section="Ecosystem" page={p}>
        <Title kicker="Chatbots">The major chat-based tools</Title>
        <div className="rise grid grid-cols-4 gap-6">
          {[
            ["ChatGPT", "OpenAI", "The pioneer. GPT-4o & o1. Best all-rounder, voice mode, plugins, Canvas."],
            ["Claude", "Anthropic", "Sonnet 3.5 & Opus. Excellent code quality, large context, Artifacts UI."],
            ["Gemini", "Google", "Gemini 1.5 Pro. Native multimodal, 2M token context, deep Google integration."],
            ["DeepSeek", "DeepSeek", "V3 & R1. Open weights, exceptional reasoning, extremely cost-effective."],
          ].map(([name, maker, d]) => (
            <Card key={name}>
              <span className="slide-caption text-primary font-bold">{maker}</span>
              <div className="slide-title mt-2">{name}</div>
              <div className="slide-caption mt-4 text-muted-foreground">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 23 (Specialised GenAI tools) ---
  {
    title: "Specialised GenAI tools",
    notes:
      "أدوات تخصصية لازم كل مبرمج يعرفها: Cursor لكتابة الكود داخل المحرر، v0 لتوليد واجهات React بالـ Tailwind، و Midjourney للصور.",
    render: (p) => (
      <SlideLayout section="Ecosystem" page={p}>
        <Title kicker="Specialised">Beyond plain chat</Title>
        <div className="rise grid grid-cols-4 gap-6">
          {[
            ["Cursor / Copilot", "Coding", "IDE integrations that autocomplete whole functions and refactor multi-file code."],
            ["v0 / Lovable", "UI generation", "Turn prompts into full React / Tailwind apps and UI components instantly."],
            ["Midjourney", "Image generation", "Industry-standard photorealistic imagery, concept art, and UI assets."],
            ["ElevenLabs", "Voice & Audio", "Ultra-realistic voice synthesis, cloning, and real-time audio translation."],
          ].map(([t, cat, d]) => (
            <Card key={t}>
              <span className="slide-caption text-primary font-bold">{cat}</span>
              <div className="slide-subtitle mt-2">{t}</div>
              <div className="slide-caption mt-3 text-muted-foreground">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 24 (ChatGPT Study mode) ---
  {
    title: "ChatGPT Study mode",
    notes:
      "ميزة مهمة جداً للطلبة: اطلب منه يشرح بأسلوب سقراطي (Socratic mode) عشان يسألك ويخليك تفكر خطوة بخطوة بدل ما يرمي الإجابة وخلاص.",
    render: (p) => (
      <SlideLayout section="Features" page={p}>
        <Title kicker="Feature focus">Study mode: learning instead of answering</Title>
        <div className="grid grid-cols-[1fr_1fr] gap-10">
          <div>
            <p className="slide-body-lg">
              Instead of giving you the solution, <span className="hl font-bold">Study mode</span> guides you through the
              answer with Socratic questions.
            </p>
            <div className="slide-body mt-10 text-muted-foreground">Alternatives</div>
            <div className="mt-4 flex flex-wrap gap-3">
              <Tag>Gemini · Guided Learning</Tag>
              <Tag>Claude · Learning mode</Tag>
              <Tag>DeepSeek</Tag>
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

  // --- SLIDE 25 (Capabilities) ---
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

  // --- SLIDE 26 (Part 4 Section) ---
  {
    title: "Part 4 — Prompt engineering",
    notes: "انتقال لأهم جزء: الـ Prompt Engineering.",
    render: (p) => SectionSlide(p, "04", "Prompt engineering", "The art and science of talking to AI."),
  },

  // --- SLIDE 27 (What is prompt engineering?) ---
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

  // --- SLIDE 28 (Elements of a prompt) ---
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

  // --- SLIDE 29 (Bad vs good prompt) ---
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
              Act as a senior JavaScript mentor. I'm a student who knows HTML/CSS but not JS. Create a{" "}
              <b>4-week plan</b>, 2 hours/day, focused on DOM & async. Format as a table: Week | Topics | Mini-project.
              End with 3 resources.
            </Prompt>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 30 (Zero-shot vs few-shot) ---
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

  // --- SLIDE 31 (Few-shot — real example) ---
  {
    title: "Few-shot — real example",
    notes: "مثال من الـ PDF: توليد أسئلة إنترفيو بأسلوب الأمثلة. وضّح إن الأمثلة حددت النوع (Technical/Behavioral) والشكل.",
    render: (p) => (
      <SlideLayout section="Techniques · Few-shot" page={p}>
        <Title kicker="Example 1">Generating interview questions</Title>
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

  // --- SLIDE 32 (Customer Support Few-Shot) ---
  {
    title: "Few-shot — Customer Support Example",
    notes:
      "ده المثال اللي موجود في الـ PDF صفحة 35: خدمة العملاء. بنحول كلام العميل لرد مؤدب ومهني، وبنديله مثالين ومطلوب منه يكمل التالتة.",
    render: (p) => (
      <SlideLayout section="Techniques · Few-shot" page={p}>
        <Title kicker="Example 2">Customer support tone conversion</Title>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <Prompt label="FEW-SHOT SUPPORT PROMPT">
            Convert the following phrases into polite customer replies:
            <br /><br />
            Customer: “Your service was bad.”<br />
            — Reply: “We're really sorry to hear that. We'll do our best to improve!”
            <br /><br />
            Customer: “I got the wrong item.”<br />
            — Reply: “Apologies for the mix-up! We'll fix this right away.”
            <br /><br />
            <span className="text-primary font-bold">Now try this one:</span><br />
            Customer: “My delivery is late.”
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

  // --- SLIDE 33 (Chain of Thought) ---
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

  // --- SLIDE 34 (RTF framework) ---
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
                <div className="slide-subtitle font-bold">{t}</div>
                <div className="slide-caption text-muted-foreground">{d}</div>
              </div>
            </div>
          ))}
        </div>
        <Prompt label="EXAMPLE">
          <b>Role:</b> Senior backend architect.
          <br />
          <b>Task:</b> Review this PostgreSQL schema for indexing issues and N+1 risk.
          <br />
          <b>Format:</b> Markdown table: Table | Issue | Severity | Recommended index.
        </Prompt>
      </SlideLayout>
    ),
  },

  // --- SLIDE 35 (RTF in Action: Java Script) ---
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

  // --- SLIDE 36 (RISEN framework) ---
  {
    title: "RISEN framework",
    notes:
      "RISEN أوسع وأقوى للمهام المعقدة: Role, Instructions, Steps, End goal, Narrowing (القيود). النقطة الخامسة Narrowing هي اللي بتمنع الموديل إنه يهري أو يخرج برة السياق.",
    render: (p) => (
      <SlideLayout section="Frameworks" page={p}>
        <Title kicker="Framework 2">RISEN — for complex tasks</Title>
        <div className="rise grid grid-cols-5 gap-6">
          {[
            ["R", "Role", "Senior product manager"],
            ["I", "Instructions", "Write PRD for auth feature"],
            ["S", "Steps", "1. User story 2. Specs 3. Risks"],
            ["E", "End goal", "Dev team ready to sprint"],
            ["N", "Narrowing", "Max 1 page, no 3rd-party auth"],
          ].map(([l, t, ex]) => (
            <Card key={l}>
              <span className="slide-title font-bold text-primary">{l}</span>
              <div className="slide-body font-bold mt-2">{t}</div>
              <div className="slide-caption mt-4 text-muted-foreground">{ex}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 37 (RISEN in Action: Marketing Strategy) ---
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

  // --- SLIDE 38 (RaR & Emotion prompting) ---
  {
    title: "RaR & Emotion prompting",
    notes:
      "تقنيتين متقدمتين: RaR (Rephrase & Respond) — اطلب منه يعيد صياغة سؤالك الأول عشان تتأكد إنه فهم. Emotion prompting — الأبحاث أثبتت إن عبارات زي 'ده مهم جداً لمستقبلي المهني' بتزود دقة الإجابة في النماذج.",
    render: (p) => (
      <SlideLayout section="Modern techniques" page={p}>
        <Title kicker="Techniques 4 & 5">RaR & Emotion prompting</Title>
        <div className="grid grid-cols-2 gap-10">
          <Card>
            <div className="slide-subtitle text-primary font-bold">RaR — Rephrase and Respond</div>
            <p className="slide-body mt-4 text-muted-foreground">
              Ask the model to rephrase your prompt before answering. Bridges the gap between what you meant and what it understood.
            </p>
            <Prompt label="RAR PROMPT" className="mt-6">
              “Rephrase this question to resolve ambiguities, then provide a comprehensive response: [...]”
            </Prompt>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary font-bold">Emotion prompting</div>
            <p className="slide-body mt-4 text-muted-foreground">
              Research shows emotional stimuli activate stronger attention weights in LLMs and yield more thorough answers.
            </p>
            <Prompt label="EMOTION CUES" className="mt-6">
              “This is critical to my career evaluation.”
              <br />
              “Take a deep breath and think step by step.”
              <br />
              “Are you absolutely certain of this answer?”
            </Prompt>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 39 (Motivational Language Phrases) ---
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

  // --- SLIDE 40 (Prompting tips) ---
  {
    title: "Prompting tips",
    notes:
      "نصائح ذهبية: حط التعليمات في الأول، استخدم فواصل زي ### عشان تفصل السياق، قول له يعمل إيه بدل ما تقوله ميعملش إيه، واستخدم أحدث موديل متاح.",
    render: (p) => (
      <SlideLayout section="Field guide" page={p}>
        <Title kicker="Cheat sheet">10 practical prompting tips</Title>
        <div className="rise grid grid-cols-2 gap-x-12 gap-y-6">
          {[
            ["1. Put instructions first", "Place the task at the top; use ### to separate context."],
            ["2. Say what TO do", "“Use async/await” works better than “Don't use .then()”."],
            ["3. Be specific on format", "Specify JSON schema, table columns, or exact word count."],
            ["4. Provide examples", "One good example beats three paragraphs of explanation."],
            ["5. Use delimiters", "Wrap user data in quotes, XML tags or markdown blocks."],
            ["6. Ask for assumptions", "“List any assumptions you made before the solution.”"],
          ].map(([t, d]) => (
            <div key={t} className="border-b border-border pb-4">
              <div className="slide-subtitle font-bold text-primary">{t}</div>
              <div className="slide-body mt-2 text-muted-foreground">{d}</div>
            </div>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 41 (Prompting is iterative) ---
  {
    title: "Prompting is iterative",
    notes:
      "محدش بيكتب برومبت كامل من أول مرة. الطبيعي: بتكتب، تبص على الناتج، تعدل وتضيّق الشروط. اعرضها كدائرة تفاعلية مستمرة.",
    render: (p) => (
      <SlideLayout section="Mindset" page={p}>
        <Title kicker="Workflow">Prompting is a loop, not a single shot</Title>
        <div className="rise flex h-[620px] items-center justify-between gap-6">
          {[
            ["01", "Draft prompt", "Start with Role + Task, keep it simple"],
            ["02", "Observe output", "Notice hallucinations, format misses, missing edge cases"],
            ["03", "Add constraints", "Narrow down with examples, length limits, forbidden patterns"],
            ["04", "Save template", "Keep successful prompts in your personal library"],
          ].map(([n, t, d], i) => (
            <div key={n} className="flex h-[420px] flex-1 flex-col justify-between rounded-[28px] border-2 border-primary/20 bg-card p-8">
              <div className="slide-mono slide-title text-primary">{n}</div>
              <div>
                <div className="slide-subtitle font-bold">{t}</div>
                <div className="slide-caption mt-3 text-muted-foreground">{d}</div>
              </div>
              <div className="slide-caption slide-mono text-muted-foreground">Step {i + 1} of 4 →</div>
            </div>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 42 (Part 5 Section) ---
  {
    title: "Part 5 — Real world",
    notes: "الجزء الخامس: تطبيقات حقيقية، شركات ناشئة، وفرص الفريلانسينج في السوق.",
    render: (p) => SectionSlide(p, "05", "Real world", "Startups, freelancing, and the hands-on lab."),
  },

  // --- SLIDE 43 (Freelancing Jobs) ---
  {
    title: "Sample GenAI Freelancing Jobs",
    notes:
      "وظائف العمل الحر الحقيقية من Upwork ومستقل وخمسات: بناء الشات بوت، تحسين الـ Prompts، وإنشاء المحتوى.",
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

  // --- SLIDE 44 (GenAI startups & products) ---
  {
    title: "GenAI startups & products",
    notes:
      "استعرض الشركات الستة اللي في الـ PDF: Loop-x, Gemelo, Apriora, Velents, Nancy, Mariana. نماذج لشركات بدأت صغيرة وكبرت بفضل الـ GenAI.",
    render: (p) => (
      <SlideLayout section="Ecosystem" page={p}>
        <Title kicker="Startups">Products built natively on GenAI</Title>
        <div className="rise grid grid-cols-3 gap-8">
          {[
            ["Apriora", "AI Interviewer", "Conducts real-time video/voice interviews with job candidates."],
            ["Velents", "Hiring platform", "AI screening and assessment platform for enterprise hiring."],
            ["Gemelo.ai", "Digital twins", "Clones human voice and appearance for interactive video."],
            ["Loop-x", "AI workflows", "Automating business operations through chained agent steps."],
            ["Nancy AI", "Talent sourcing", "AI recruiter scanning the web for specialized engineering talent."],
            ["Mariana", "Marketing", "Generates high-converting marketing copy and ad creatives."],
          ].map(([n, cat, d]) => (
            <Card key={n}>
              <span className="slide-caption text-primary font-bold">{cat}</span>
              <div className="slide-subtitle mt-2">{n}</div>
              <div className="slide-caption mt-3 text-muted-foreground">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 45 (Apriora AI Spotlight) ---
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

  // --- SLIDE 46 (Part 6 Section) ---
  {
    title: "Part 6 — Limits & safety",
    notes: "الجزء السادس: القيود والأمان، إزاي متقعش في فخ الهلوسة وتسريب الداتا.",
    render: (p) => SectionSlide(p, "06", "Limits & safety", "Where GenAI fails, and how to stay secure."),
  },

  // --- SLIDE 47 (AI limitations) ---
  {
    title: "AI limitations",
    notes:
      "الهلوسة Hallucination هي الخطر الأكبر: الموديل مش بيكدب عن قصد، هو بيكمّل الكلام حتى لو مش حقيقي. اسألهم مين شاف ChatGPT بيخترع مكتبة مش موجودة؟",
    render: (p) => (
      <SlideLayout section="Guardrails" page={p}>
        <Title kicker="Weaknesses">Where generative models struggle</Title>
        <div className="rise grid grid-cols-3 gap-8">
          {[
            ["Hallucinations", "Generating plausible-sounding falsehoods: fake package names, wrong function signatures, made-up citations."],
            ["Knowledge cutoffs", "Models don't know yesterday's news or library releases unless connected to search or trained recently."],
            ["Subtle reasoning bugs", "Off-by-one errors in loops, missing edge cases in auth, assuming happy-path in architecture."],
          ].map(([t, d]) => (
            <Card key={t}>
              <div className="slide-subtitle text-primary font-bold">{t}</div>
              <p className="slide-body mt-4 text-muted-foreground">{d}</p>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 48 (Security & data privacy) ---
  {
    title: "Security & data privacy",
    notes:
      "قواعد لا تقبل التفاوض في الشركات: متكتبش أسماء العملاء، متكتبش أرقام بطاقات أو كلمات سر، اتأكد من سياسة الشركة في تدريب الموديلات.",
    render: (p) => (
      <SlideLayout section="Security" page={p}>
        <Title kicker="Data privacy">Rules of engagement for enterprise code</Title>
        <div className="rise grid grid-cols-3 gap-8">
          <Card>
            <div className="slide-subtitle text-primary font-bold">1. Zero confidential data</div>
            <p className="slide-body mt-4 text-muted-foreground">
              Strip company names, customer emails, internal server IPs, and database connection strings before prompting.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary font-bold">2. Opt-out of training</div>
            <p className="slide-body mt-4 text-muted-foreground">
              Ensure you use enterprise / API tiers where provider policies state inputs are <b>not</b> used to retrain the model.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary font-bold">3. Prompt injection risk</div>
            <p className="slide-body mt-4 text-muted-foreground">
              When building apps with LLMs, sanitize user inputs so malicious users can't override your system prompt.
            </p>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 49 (Lab) ---
  {
    title: "Lab — Travel Planner AI Assistant",
    notes:
      "تمرين اللاب العملي: كل فريق هيصمم برومبت لمساعد سفر. المطلوب 3 محاولات (Zero-shot, Few-shot, Refined) ومقارنة النتائج.",
    render: (p) => (
      <SlideLayout section="Hands-on Lab (3 Hours)" page={p}>
        <Title kicker="Practical exercise">Build a Travel Planner AI Assistant</Title>
        <div className="grid grid-cols-[1.2fr_0.8fr] gap-10">
          <div className="slide-card space-y-6 p-10">
            <div className="slide-subtitle text-primary font-bold">The Challenge</div>
            <p className="slide-body text-muted-foreground">
              In teams of 2–3, design a prompt system that helps users plan a 3-day trip to any city, given their budget,
              interests, and travel style.
            </p>
            <div className="space-y-3 pt-4">
              <div className="slide-body font-bold">Deliverables:</div>
              <ul className="space-y-2 slide-caption text-muted-foreground">
                <li>• Version 1: Zero-shot prompt (see where it fails).</li>
                <li>• Version 2: Few-shot prompt with 1 ideal itinerary example.</li>
                <li>• Version 3: Full RTF or RISEN prompt with structured table output.</li>
                <li>• A 2-minute demo of the final assistant to the class.</li>
              </ul>
            </div>
          </div>
          <div className="slide-card flex flex-col justify-between p-10">
            <div>
              <div className="slide-subtitle font-bold">Evaluation criteria</div>
              <div className="mt-6 space-y-4">
                {[
                  ["Specificity", "Does it tailor to the given budget?"],
                  ["Formatting", "Is the output clean and structured?"],
                  ["Realism", "Are times, transit, and open hours feasible?"],
                  ["Robustness", "Does it handle weird inputs gracefully?"],
                ].map(([t, d]) => (
                  <div key={t} className="border-l-4 border-primary pl-4">
                    <div className="slide-caption font-bold">{t}</div>
                    <div className="slide-caption text-muted-foreground">{d}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="slide-mono slide-caption text-primary">Time: 2.5h build + 30m presentations</div>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 50 (Self-study courses) ---
  {
    title: "Self-study courses",
    notes:
      "اختم بالموارد عشان يكملوا مذاكرة: كورسات مهارة تك الحكومية المجانية، كورس أندرو إنج في DeepLearning.AI، وكورس كورتسيرا.",
    render: (p) => (
      <SlideLayout section="Next steps" page={p}>
        <Title kicker="Keep learning">Recommended free courses</Title>
        <div className="rise grid grid-cols-3 gap-8">
          <Card>
            <span className="slide-caption text-primary font-bold">MAHARATECH · ITI</span>
            <div className="slide-subtitle font-bold mt-2">Exploring Generative AI</div>
            <p className="slide-caption text-muted-foreground mt-3">
              Course #2294 · Tools, use cases and future trends. Arabic video lessons.
            </p>
          </Card>
          <Card>
            <span className="slide-caption text-primary font-bold">DEEPLEARNING.AI · MUST</span>
            <div className="slide-subtitle font-bold mt-2">ChatGPT Prompt Eng. for Developers</div>
            <p className="slide-caption text-muted-foreground mt-3">
              By Andrew Ng & Isa Fulford (OpenAI). Hands-on Python API prompting.
            </p>
          </Card>
          <Card>
            <span className="slide-caption text-primary font-bold">COURSERA · VANDERBILT</span>
            <div className="slide-subtitle font-bold mt-2">Prompt Engineering for ChatGPT</div>
            <p className="slide-caption text-muted-foreground mt-3">
              Dr. Jules White. Patterns, reasoning, and advanced frameworks.
            </p>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 51 (Essential Skills Course) ---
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

  // --- SLIDE 52 (Thank you) ---
  {
    title: "Thank you",
    notes: "اشكرهم وافتح باب الأسئلة. فكّرهم: 'الأدوات بتتغير كل شهر، بس طريقة التفكير وصياغة السؤال بتفضل معاك'.",
    render: (p) => (
      <SlideLayout tone="red">
        <div className="rise flex h-full flex-col justify-between py-12">
          <div>
            <div className="slide-kicker opacity-80">Wrap up</div>
            <h2 className="slide-title-lg mt-6">Thank you & happy prompting!</h2>
            <p className="slide-body-lg mt-8 max-w-[1200px] opacity-90">
              “AI won’t replace you. An engineer who knows how to prompt AI will.”
            </p>
          </div>
          <div className="slide-caption slide-mono flex justify-between opacity-80">
            <span>Information Technology Institute (ITI)</span>
            <span>Q&A Session</span>
          </div>
        </div>
      </SlideLayout>
    ),
  },
];
