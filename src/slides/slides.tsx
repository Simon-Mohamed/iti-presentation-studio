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
      "احكي القصة: الذكاء الاصطناعي بدأ بقواعد بنكتبها بإيدينا، بعدين علمناه يتعلم من الداتا، بعدين شبكات عصبية عميقة، ودلوقتي Transformers بتولّد محتوى جديد.",
    render: (p) => (
      <SlideLayout section="A brief history" page={p}>
        <Title kicker="Timeline">From rule engines to LLMs</Title>
        <div className="rise relative mt-16">
          <div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 bg-border" />
          <div className="relative grid grid-cols-4 gap-8">
            {[
              ["1950s", "Rules & symbols", "Early chess programs, expert systems"],
              ["1990s", "Machine learning", "Spam filters, recommendation engines"],
              ["2012", "Deep learning", "ImageNet moment, GPUs, computer vision"],
              ["2017+", "Transformers & GenAI", "Attention mechanism, ChatGPT, Claude"],
            ].map(([y, t, d]) => (
              <div key={y} className="slide-card relative bg-card p-8">
                <span className="absolute -top-4 left-8 h-8 w-8 rounded-full border-4 border-background bg-primary" />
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

  // --- SLIDE 07 (AI: Myth vs Reality - PDF p.8) ---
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

  // --- SLIDE 08 (Concentric Circles: AI vs ML vs DL vs GenAI - الصورة المرفقة) ---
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

  // --- SLIDE 09 (What is Generative AI?) ---
  {
    title: "What is Generative AI?",
    notes:
      "التعريف: نوع من الـ AI بيتعلم الأنماط من بيانات ضخمة وبعدين يولّد محتوى جديد شبهها. الفرق الجوهري: الـ AI التقليدي بيصنّف أو يتوقع (هل الإيميل spam؟)، الـ GenAI بيخلق (اكتبلي إيميل).",
    render: (p) => (
      <SlideLayout section="Introducing GenAI" page={p}>
        <Title kicker="Definition">What is Generative AI?</Title>
        <p className="slide-body-lg max-w-[1500px]">
          A branch of AI that creates <span className="hl font-bold">new content</span> — text, images, code, audio,
          synthetic data — based on patterns learned from training data.
        </p>
        <div className="rise mt-14 grid grid-cols-4 gap-8">
          {[
            ["Traditional AI", "Classifies, predicts, analyses", "“Is this email spam or not?”"],
            ["Generative AI", "Creates, summarises, expands", "“Draft a response to this email.”"],
            ["Key shift", "From perception to creation", "Software that writes software."],
            ["Core engine", "Foundation models (LLMs)", "Trained once on internet-scale data."],
          ].map(([t, sub, ex]) => (
            <Card key={t}>
              <div className="slide-subtitle text-primary">{t}</div>
              <div className="slide-body mt-2 font-bold">{sub}</div>
              <div className="slide-caption mt-6 border-t border-border pt-4 text-muted-foreground">{ex}</div>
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
      "فكّك الأسطورة: النموذج مش 'واعي' ومش 'بيفكر'. هو دالة إحصائية عملاقة بتتوقع الكلمة التالية (next-token prediction) بناءً على كل الكلام اللي فات. ده مفتاح فهم ليه بيهلوس أحياناً.",
    render: (p) => (
      <SlideLayout section="Under the hood" page={p}>
        <Title kicker="Mechanism">How does an LLM actually work?</Title>
        <div className="grid grid-cols-[1fr_1.1fr] gap-12">
          <div className="space-y-6">
            <p className="slide-body-lg">
              At its core, a Large Language Model does one thing:{" "}
              <span className="hl font-bold">predict the next token</span>.
            </p>
            <p className="slide-body text-muted-foreground">
              Trained on trillions of words, it calculates probability distributions over vocabulary for what should
              come next.
            </p>
            <div className="slide-body rounded-2xl bg-muted p-6">
              <b>Important:</b> An LLM does not have facts, feelings or consciousness. It has probabilities and patterns.
            </div>
          </div>
          <div className="slide-card space-y-4 p-8">
            <div className="slide-caption font-bold text-primary">NEXT-TOKEN PREDICTION EXAMPLE</div>
            <div className="slide-subtitle font-mono">“The Egyptian capital is ___”</div>
            <div className="space-y-3 pt-4">
              {[
                ["Cairo", "98.2%"],
                ["Alexandria", "1.1%"],
                ["Giza", "0.4%"],
                ["a large city", "0.2%"],
              ].map(([tok, prob]) => (
                <div key={tok} className="flex items-center justify-between border-b border-border py-2">
                  <span className="slide-body font-mono">{tok}</span>
                  <div className="flex items-center gap-4">
                    <div className="h-3 rounded-full bg-primary" style={{ width: `${parseFloat(prob) * 2.2}px` }} />
                    <span className="slide-mono slide-caption text-muted-foreground">{prob}</span>
                  </div>
                </div>
              ))}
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
      "أبرز الاستخدامات العملية اللي بتوفر وقت حقيقي: كتابة الكود، التوثيق، شرح الـ bugs، تلخيص الاجتماعات، والعصف الذهني. اسألهم: حد جرب يستخدمه في حاجة تانية؟",
    render: (p) => (
      <SlideLayout section="Impact" page={p}>
        <Title kicker="Value">Where does GenAI create real value?</Title>
        <div className="rise grid grid-cols-3 gap-8">
          {[
            ["Code & debug", "Generate boilerplate, write tests, explain stack traces, refactor functions."],
            ["Learn faster", "“Explain this React hook like I'm 10”, quiz me on SQL, find edge cases."],
            ["Summarise & write", "Meeting notes, PR descriptions, customer emails, project specs."],
            ["Brainstorm", "Architecture alternatives, feature names, test cases, attack vectors."],
            ["Transform formats", "JSON to TypeScript types, raw text to markdown tables, SQL to schema."],
            ["Automate workflows", "Connecting LLMs to tools via APIs to automate multi-step jobs."],
          ].map(([t, d]) => (
            <Card key={t}>
              <div className="slide-subtitle font-bold text-primary">{t}</div>
              <div className="slide-body mt-3 text-muted-foreground">{d}</div>
            </Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 12 (Who Should Learn - PDF p.11) ---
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

  // --- SLIDE 13 (Will AI Replace Jobs & Stats - PDF p.12-13) ---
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
      "قواعد اشتباك واضحة: للطالب، الـ AI وسيلة لتسريع الفهم مش بديل للمجهود؛ للمطور المحترف، مسؤولية الكود اللي بيوصل للإنتاج تقع عليك أنت مش على الـ AI.",
    render: (p) => (
      <SlideLayout section="Ethics" page={p}>
        <Title kicker="Responsibility">How to use AI tools responsibly</Title>
        <div className="rise grid grid-cols-2 gap-10">
          <div className="slide-card space-y-6 p-10">
            <div className="slide-subtitle font-bold text-primary">For students & trainees</div>
            <ul className="space-y-4 slide-body">
              <li>• Use it to explain code, not to skip thinking.</li>
              <li>• Ask "why does this work?" before pasting.</li>
              <li>• Solve the problem yourself first, then compare.</li>
              <li>• Never submit code you cannot explain line-by-line.</li>
            </ul>
          </div>
          <div className="slide-card space-y-6 p-10">
            <div className="slide-subtitle font-bold text-primary">For professionals</div>
            <ul className="space-y-4 slide-body">
              <li>• You are 100% accountable for what you commit.</li>
              <li>• Never paste API keys, credentials, or client PII.</li>
              <li>• Verify packages and imports exist (beware hallucinations).</li>
              <li>• Check licenses of AI-suggested snippets.</li>
            </ul>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 15 (Part 2 Section) ---
  {
    title: "Part 2 — Key terminology",
    notes: "الجزء الثاني: المصطلحات الأساسية اللي لازم كل مطور يفهمها عشان يعرف يتعامل مع النماذج برمجياً أو عبر الواجهات.",
    render: (p) => SectionSlide(p, "02", "Key terminology", "The foundational concepts: LLMs, tokens, RAG and agents."),
  },

  // --- SLIDE 16 (LLM, Prompt, Completion, Tokens) ---
  {
    title: "LLM, Prompt, Completion, Tokens",
    notes:
      "الأربع كلمات المفتاحية: الـ LLM هو الموديل؛ الـ Prompt هو مدخلك؛ الـ Completion هو المخرج؛ والـ Tokens هي وحدة الحساب الأساسية في القراءة والكتابة والتسعير.",
    render: (p) => (
      <SlideLayout section="Vocabulary" page={p}>
        <Title kicker="Core terms">The four building blocks</Title>
        <div className="rise grid grid-cols-2 gap-8">
          {[
            ["LLM", "Large Language Model", "A massive neural net trained on billions of parameters to understand and generate text."],
            ["Prompt", "The input instruction", "The natural language instruction, question, or context you pass to the model."],
            ["Completion", "The generated output", "The model's answer, continuation, or solution in response to your prompt."],
            ["Tokens", "Units of text", "The chunks (words or sub-words) the model processes. 1,000 tokens ≈ 750 words."],
          ].map(([term, kicker, d]) => (
            <Card key={term}>
              <div className="slide-mono slide-caption text-primary">{kicker}</div>
              <div className="slide-title mt-2">{term}</div>
              <div className="slide-body mt-4 text-muted-foreground">{d}</div>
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
      "وضّح للطلاب إن التوكن مش بالضرورة كلمة كاملة: الكلمات الشائعة بتبقى توكن واحد، والكلمات النادرة أو اللغات التانية زي العربي بتتقسم لتوكنز أكتر، وده بيأثر على التكلفة والـ Context Window.",
    render: (p) => (
      <SlideLayout section="Tokens" page={p}>
        <Title kicker="Tokenisation">Tokens in action: words are broken into chunks</Title>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-12">
          <div className="slide-card space-y-6 p-10">
            <div className="slide-caption text-muted-foreground">SENTENCE EXAMPLE</div>
            <div className="slide-title">“ChatGPT is smart”</div>
            <div className="flex flex-wrap gap-3 pt-4">
              {[
                ["Chat", "bg-primary text-primary-foreground"],
                ["G", "bg-primary/20 text-primary"],
                ["PT", "bg-primary text-primary-foreground"],
                [" is", "bg-primary/20 text-primary"],
                [" smart", "bg-primary text-primary-foreground"],
              ].map(([t, c]) => (
                <span key={t} className={`slide-mono slide-subtitle rounded-2xl px-6 py-4 font-bold ${c}`}>
                  {t}
                </span>
              ))}
            </div>
            <div className="slide-caption slide-mono text-muted-foreground">3 words → 5 tokens</div>
          </div>
          <div className="rise space-y-6">
            <Card>
              <div className="slide-subtitle font-bold text-primary">Rules of thumb</div>
              <ul className="mt-3 space-y-2 slide-body text-muted-foreground">
                <li>• 1 token ≈ 4 characters in English.</li>
                <li>• 100 tokens ≈ 75 English words.</li>
                <li>• Arabic text uses 2–4x more tokens per word than English.</li>
              </ul>
            </Card>
            <Card>
              <div className="slide-subtitle font-bold text-primary">Why tokens matter</div>
              <ul className="mt-3 space-y-2 slide-body text-muted-foreground">
                <li>• API pricing is billed per 1M tokens (input vs output).</li>
                <li>• Every model has a fixed Context Window (e.g. 128k tokens).</li>
              </ul>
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
      "النماذج مش بس شات نصي: دلوقتي فيه Multimodal (صوت وصورة وفيديو)، وفيه RAG لربط النماذج بداتا الشركة الخاصة، وفيه Agents بتنفذ مهام متعددة الخطوات.",
    render: (p) => (
      <SlideLayout section="Frontiers" page={p}>
        <Title kicker="Emerging">Beyond text: Multimodal, RAG & Agents</Title>
        <div className="rise grid grid-cols-3 gap-8">
          <Card>
            <div className="slide-subtitle text-primary">Multimodal</div>
            <div className="slide-body mt-2 font-bold">Text + Vision + Audio + Video</div>
            <p className="slide-caption mt-4 text-muted-foreground">
              Models like GPT-4o, Gemini 1.5, and Claude 3.5 Sonnet read charts, hear speech, and generate diagrams natively.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">RAG</div>
            <div className="slide-body mt-2 font-bold">Retrieval-Augmented Generation</div>
            <p className="slide-caption mt-4 text-muted-foreground">
              Fetch private internal documents from a database and paste them into the prompt so the LLM answers from your facts, not memory.
            </p>
          </Card>
          <Card>
            <div className="slide-subtitle text-primary">AI Agents</div>
            <div className="slide-body mt-2 font-bold">Autonomous loops with tools</div>
            <p className="slide-caption mt-4 text-muted-foreground">
              An LLM equipped with tools (browser, terminal, search, APIs) that plans, acts, observes the result, and loops until the task is complete.
            </p>
          </Card>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 19 (Sora: Text-to-Video - PDF p.27) ---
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
      "النماذج الاستدلالية (Reasoning models) زي OpenAI o1 و DeepSeek R1 بتاخد وقت تفكر قبل ما ترد وبتستخدم سلاسل أفكار خفية لحل المسائل المعقدة في البرمجة والرياضيات.",
    render: (p) => (
      <SlideLayout section="Frontiers" page={p}>
        <Title kicker="State of the art">Reasoning models: thinking before speaking</Title>
        <div className="grid grid-cols-2 gap-10">
          <div className="slide-card space-y-6 p-10">
            <div className="slide-subtitle text-primary font-bold">Standard LLM vs Reasoning LLM</div>
            <div className="space-y-4 slide-body">
              <div>
                <b>Standard (GPT-4o, Sonnet):</b> Generates tokens immediately. Fast, creative, broad knowledge.
              </div>
              <div>
                <b>Reasoning (o1, o3, R1):</b> Generates internal "chain of thought" before emitting the first token. Slower, but dramatically better at math, architecture and hard bugs.
              </div>
            </div>
          </div>
          <div className="slide-card space-y-6 p-10">
            <div className="slide-subtitle text-primary font-bold">When to reach for which?</div>
            <div className="space-y-3 slide-body">
              <div className="flex items-center gap-3">
                <Tag>Standard</Tag>
                <span>Drafting copy, translating, summarizing, quick scripts</span>
              </div>
              <div className="flex items-center gap-3">
                <Tag>Reasoning</Tag>
                <span>Refactoring complex architecture, security audits, math proofs</span>
              </div>
            </div>
          </div>
        </div>
      </SlideLayout>
    ),
  },

  // --- SLIDE 21 (Part 3 Section) ---
  {
    title: "Part 3 — Models & tools",
    notes: "الجزء الثالث: خريطة النماذج والأدوات العملية المتاحة في السوق، والفرق بين كل أداة والتانية.",
    render: (p) => SectionSlide(p, "03", "Models & tools", "Who builds what, which to choose, and specialized tools."),
  },

  // --- SLIDE 22 (Chat-based AI tools) ---
  {
    title: "Chat-based AI tools",
    notes:
      "مقارنة سريعة بين الأربعة الكبار في الشات: ChatGPT من OpenAI، Claude من Anthropic، Gemini من Google، و DeepSeek المفتوح المصدر والمنافس بقوة.",
    render: (p) => (
      <SlideLayout section="Landscape" page={p}>
        <Title kicker="Top picks">Top chat-based AI models</Title>
        <div className="rise grid grid-cols-4 gap-6">
          {[
            ["ChatGPT", "OpenAI", "Most popular, massive ecosystem, Advanced Voice, Canvas, Custom GPTs."],
            ["Claude", "Anthropic", "Developer favorite, Artifacts UI, exceptional code quality & tone."],
            ["Gemini", "Google", "Largest context window (1M–2M tokens), multimodal audio/video natively."],
            ["DeepSeek", "DeepSeek", "Open-weight powerhouse, extremely cheap API, top math & code reasoning."],
          ].map(([name, maker, d]) => (
            <Card key={name}>
              <div className="slide-caption text-primary font-bold">{maker}</div>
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
      "الشات مجرد واجهة واحدة: المطورين بيستخدموا Cursor في البرمجة، والمصممين Midjourney للصور، ومنشئي المحتوى ElevenLabs للصوت، وفيه أدوات تانية للبحث زي Perplexity.",
    render: (p) => (
      <SlideLayout section="Tooling" page={p}>
        <Title kicker="Ecosystem">Specialised tools beyond chat</Title>
        <div className="rise grid grid-cols-4 gap-6">
          {[
            ["Cursor / Copilot", "Code IDE", "AI code completion, repository-wide reasoning, inline edits directly inside VS Code."],
            ["Midjourney / DALL·E", "Visuals", "Text-to-image models for UI assets, concept art, photorealistic product shots."],
            ["ElevenLabs", "Audio & voice", "Hyper-realistic voice synthesis, voice cloning, multilingual dubbing."],
            ["Perplexity", "Search engine", "Conversational search with cited real-time web sources instead of blue links."],
          ].map(([t, tag, d]) => (
            <Card key={t}>
              <Tag>{tag}</Tag>
              <div className="slide-subtitle mt-4 font-bold">{t}</div>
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

  // --- SLIDE 32 (Few-shot — Customer Support Example - PDF p.35) ---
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

  // --- SLIDE 35 (RTF in Action: Java Script - PDF p.41) ---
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

  // --- SLIDE 37 (RISEN in Action: Marketing Strategy - PDF p.43) ---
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

  // --- SLIDE 39 (Motivational Language Phrases - PDF p.46) ---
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

  // --- SLIDE 43 (Sample Freelancing Jobs - PDF p.15) ---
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

  // --- SLIDE 45 (Startup Spotlight: Apriora AI - PDF p.18) ---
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

  // --- SLIDE 51 (Essential Skills Course - PDF p.55) ---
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
