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

{
  title: "Generative AI & Prompt Engineering",
  notes:
    "Introduce Generative AI as a creative technology. Explain how it learns patterns from large datasets and transforms them into new content. Ask students to share examples of how they have used AI tools.",
  render: (p) => (
    <SlideLayout section="Introduction" page={p}>
      <div className="flex h-full flex-col">
        <Title kicker="The big picture">
          Generative AI & Prompt Engineering
        </Title>

        <div className="rise grid flex-1 grid-cols-[1.2fr_0.8fr] items-center gap-12">

          {/* Left: Main content */}
          <div>
            <ul className="slide-body-lg space-y-7 leading-relaxed">
              <li>
                <span className="mr-3 text-primary">•</span>
                Generative AI creates new content like text, images,
                and music from data.
              </li>

              <li>
                <span className="mr-3 text-primary">•</span>
                It learns patterns from huge datasets to produce
                human-like output.
              </li>

              <li>
                <span className="mr-3 text-primary">•</span>
                It's revolutionizing fields from education to
                entertainment to software development.
              </li>

              <li>
                <span className="mr-3 text-primary">•</span>
                Generative AI is not just smart —
                <span className="font-bold text-primary">
                  {" "}it's creative.
                </span>
              </li>

              <li>
                <span className="mr-3 text-primary">•</span>
                With the right prompt, Generative AI can write,
                draw, or even code.
              </li>
            </ul>
          </div>

          {/* Right: Visual element */}
          <div className="flex items-center justify-center">
            <div className="relative flex aspect-square w-full max-w-[540px]
              items-center justify-center rounded-[40px]
              bg-primary-soft">

              <div className="absolute left-8 top-10 rounded-2xl
                bg-card px-6 py-4 shadow-lg">
                <span className="slide-caption text-primary font-bold">
                  Text
                </span>
              </div>

              <div className="absolute right-8 top-24 rounded-2xl
                bg-card px-6 py-4 shadow-lg">
                <span className="slide-caption text-primary font-bold">
                  Images
                </span>
              </div>

              <div className="absolute bottom-16 left-10 rounded-2xl
                bg-card px-6 py-4 shadow-lg">
                <span className="slide-caption text-primary font-bold">
                  Code
                </span>
              </div>

              <div className="flex flex-col items-center">
                <div className="flex h-48 w-48 items-center
                  justify-center rounded-[48px] bg-primary
                  text-[100px] shadow-xl">
                  🤖
                </div>

                <div className="slide-subtitle mt-8 font-bold">
                  Generative AI
                </div>

                <div className="slide-caption mt-2 text-muted-foreground">
                  Turning ideas into creations
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom takeaway */}
        <div className="mt-8 border-t border-border pt-7 text-center">
          <p className="slide-subtitle font-bold text-primary">
            Prompt Engineering and Beyond:
            {" "}It's the Human Touch that Powers Generative AI Success.
          </p>
        </div>
      </div>
    </SlideLayout>
  ),
},

  // --- SLIDE 07 (AI: Myth vs Reality) ---
  {
    title: "AI: Myth vs. Reality",
    notes:
      "ناقش مع الطلاب الخرافات الثمانية. وضّح أن GenAI أداة قوية لكنها ليست واعية أو معصومة من الخطأ. ركّز على أهمية المهارات البشرية، كتابة الـ prompts الجيدة، والتحقق من المخرجات قبل استخدامها.",
    render: (p) => (
      <SlideLayout section="Grounding" page={p}>
        <Title kicker="Separating Hype From Reality">
          AI: Myth vs. Reality
        </Title>

        <div className="rise grid grid-cols-2 gap-7">

          {/* MYTHS */}
          <div className="slide-card p-6 space-y-4">
            <div className="slide-subtitle font-bold text-destructive border-b border-border pb-3">
              ✕ The Myths
            </div>

            <div className="space-y-4">
              {[
                [
                  "Generative AI is always correct.",
                  "It understands like a human.",
                ],
                [
                  "GenAI can think or feel.",
                  "It creates completely original content.",
                ],
                [
                  "Anyone can use GenAI without skill.",
                  "It will replace all human jobs.",
                ],
                [
                  "AI-generated content is always safe to use.",
                  "Only tech experts can use it.",
                ],
              ].flat().map((myth, i) => (
                <div
                  key={i}
                  className="flex gap-3 border-b border-border/60 pb-3 last:border-0"
                >
                  <span className="font-bold text-destructive shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="slide-caption font-medium">
                    {myth}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* REALITY */}
          <div className="slide-card p-6 space-y-4">
            <div className="slide-subtitle font-bold text-primary border-b border-border pb-3">
              ✓ The Reality
            </div>

            <div className="space-y-4">
              {[
                "AI can confidently generate false or misleading content.",
                "AI predicts patterns; it doesn't truly comprehend meaning or context.",
                "AI has no emotions, consciousness, or self-awareness.",
                "It recombines existing data in new ways — not always truly creative.",
                "Without good prompts, results can be vague or unhelpful.",
                "GenAI supports humans — it doesn't replace creativity, empathy, or judgment.",
                "It may include bias, inappropriate, or copyrighted information.",
                "Today's tools are user-friendly for writers, students, designers, and more.",
              ].map((reality, i) => (
                <div
                  key={i}
                  className="flex gap-3 border-b border-border/60 pb-3 last:border-0"
                >
                  <span className="font-bold text-primary shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="slide-caption">
                    {reality}
                  </p>
                </div>
              ))}
            </div>
          </div>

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
    title: "Part 1 — From AI to GenAI",
    notes: "انتقال للجزء الأول.",
    render: (p) => SectionSlide(p, "01", "From AI to Generative AI", "How we got here — and what actually changed."),
  },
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
        <p className="slide-caption mt-5 text-muted-foreground">8 tokens · 32 characters · 5 words</p>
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
              <Tag>OpenAI o-series</Tag>
              <Tag>DeepSeek-R1</Tag>
              <Tag>Gemini Thinking</Tag>
              <Tag>Claude extended thinking</Tag>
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
              <div className="slide-subtitle">{t}</div>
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
      "Sora من OpenAI بيعمل فيديو من نص. وفي أدوات متخصصة لكل نوع محتوى. اعرض demo سريع لو الوقت يسمح (مثلاً NotebookLM على PDF المحاضرة نفسها).",
    render: (p) => (
      <SlideLayout section="Beyond chat" page={p}>
        <Title>Specialised tools by output</Title>
        <div className="rise grid grid-cols-4 gap-6">
          {[
            ["Images", ["GPT Image / DALL·E", "Midjourney", "Imagen", "Firefly"]],
            ["Video", ["Sora", "Veo", "Runway", "Kling"]],
            ["Code", ["GitHub Copilot", "Cursor", "Claude Code", "Lovable"]],
            ["Research", ["Perplexity", "NotebookLM", "Deep Research", "Elicit"]],
          ].map(([t, items]) => (
            <Card key={t as string} className="min-h-[560px]">
              <div className="slide-subtitle text-primary">{t as string}</div>
              <ul className="slide-body mt-8 space-y-5">
                {(items as string[]).map((i) => (
                  <li key={i} className="border-b border-border pb-4">
                    {i}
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
            <Title kicker="Your personal tutor">ChatGPT “Study & Learn” mode</Title>
            <p className="slide-body-lg">
              Instead of handing you the answer, it <span className="hl font-bold">asks questions</span>, gives hints
              and checks your understanding step by step.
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
          product. Begin by [identifying the target audience], then [create a messaging strategy], next [choose the best
          channels], finally [outline a launch plan with a timeline]. Ensure it [focuses on eco-conscious consumers].
        </Prompt>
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
            ["Gemelo AI", "AI digital-twin creator", "gemelo.ai"],
            ["Apriora", "AI recruitment interviews", "apriora.ai"],
            ["Velents", "AI hiring & interviews", "velents.com"],
            ["Nancy AI", "AI recruitment assistant", "nancy-ai.com"],
            ["Mariana AI", "AI for medical documentation", "marianaai.com"],
          ].map(([t, d, u]) => (
            <Card key={t} className="min-h-[240px]">
              <div className="slide-subtitle">{t}</div>
              <div className="slide-body mt-3 text-muted-foreground">{d}</div>
              <div className="slide-caption slide-mono mt-5 text-primary">{u}</div>
            </Card>
          ))}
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
              <div className="slide-body mt-5 font-bold">{t}</div>
              <div className="slide-caption slide-mono mt-3 text-primary">{s}</div>
            </Card>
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
