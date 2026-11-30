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
          <Title kicker="The big picture">Generative AI & Prompt Engineering</Title>

          <div className="rise grid flex-1 grid-cols-[1.2fr_0.8fr] items-center gap-12">
            {/* Left: Main content */}
            <div>
              <ul className="slide-body-lg space-y-7 leading-relaxed">
                <li>
                  <span className="mr-3 text-primary">•</span>
                  Generative AI creates new content like text, images, and music from data.
                </li>

                <li>
                  <span className="mr-3 text-primary">•</span>
                  It learns patterns from huge datasets to produce human-like output.
                </li>

                <li>
                  <span className="mr-3 text-primary">•</span>
                  It's revolutionizing fields from education to entertainment to software development.
                </li>

                <li>
                  <span className="mr-3 text-primary">•</span>
                  Generative AI is not just smart —
                  <span className="font-bold text-primary"> it's creative.</span>
                </li>

                <li>
                  <span className="mr-3 text-primary">•</span>
                  With the right prompt, Generative AI can write, draw, or even code.
                </li>
              </ul>
            </div>

            {/* Right: Visual element */}
            <div className="flex items-center justify-center">
              <div
                className="relative flex aspect-square w-full max-w-[540px]
              items-center justify-center rounded-[40px]
              bg-primary-soft"
              >
                <div
                  className="absolute left-8 top-10 rounded-2xl
                bg-card px-6 py-4 shadow-lg"
                >
                  <span className="slide-caption text-primary font-bold">Text</span>
                </div>

                <div
                  className="absolute right-8 top-24 rounded-2xl
                bg-card px-6 py-4 shadow-lg"
                >
                  <span className="slide-caption text-primary font-bold">Images</span>
                </div>

                <div
                  className="absolute bottom-16 left-10 rounded-2xl
                bg-card px-6 py-4 shadow-lg"
                >
                  <span className="slide-caption text-primary font-bold">Code</span>
                </div>

                <div className="flex flex-col items-center">
                  <div
                    className="flex h-48 w-48 items-center
                  justify-center rounded-[48px] bg-primary
                  text-[100px] shadow-xl"
                  >
                    🤖
                  </div>

                  <div className="slide-subtitle mt-8 font-bold">Generative AI</div>

                  <div className="slide-caption mt-2 text-muted-foreground">Turning ideas into creations</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom takeaway */}
          <div className="mt-8 border-t border-border pt-7 text-center">
            <p className="slide-subtitle font-bold text-primary">
              Prompt Engineering and Beyond: It's the Human Touch that Powers Generative AI Success.
            </p>
          </div>
        </div>
      </SlideLayout>
    ),
  },
  // --- NEW SLIDE: Why do we need to know about Gen AI? ---
  {
    title: "Why do we need to know about Gen AI?",
    notes:
      "اطرح السؤال ده على الطلاب قبل الانتقال لمين المفروض يتعلم Gen AI. خلّيهم يقولوا ليه مهم نفهمه مش بس نستخدمه عشوائياً.",
    render: (p) => (
      <SlideLayout tone="ink" section="Why it matters" page={p}>
        <div className="rise flex h-full flex-col justify-center">
          <div className="slide-kicker text-primary">Core question</div>
          <p className="slide-title-lg mt-6 max-w-[1500px]">
            Why do we need to know about <span className="text-primary">Gen AI</span>?
          </p>
          <div className="mt-10 h-[6px] w-[180px] rounded bg-primary" />
          <p className="slide-body-lg mt-10 max-w-[1250px] opacity-75">
            Understanding how it works, where it shines, and where it fails is the difference between blind copy-paste
            and real leverage.
          </p>
        </div>
      </SlideLayout>
    ),
  },
  // --- NEW SLIDE: Who should learn about Gen AI? ---
  {
    title: "Who should learn about Gen AI?",
    notes:
      "وضّح إن تعلم Gen AI مش مقتصر على بتوع الـ AI بس: مطوري الـ AI بيصمموا ويحسّنوا النماذج، مطوري البرمجيات بيزودوا إنتاجيتهم ويبنوا تطبيقات بـ APIs، والجميع محتاج يفهم الأساسيات عشان يواكب سوق العمل.",
    render: (p) => (
      <SlideLayout section="Audience & Relevance" page={p}>
        <Title kicker="Across roles and industries">Who should learn about Gen AI?</Title>

        <div className="rise grid grid-cols-[1.35fr_0.65fr] items-center gap-10">
          <div className="space-y-6">
            <Card className="p-7">
              <div className="flex items-center justify-between">
                <span className="slide-subtitle font-bold text-primary">AI / Machine Learning Developers</span>
                <Tag>Build & Refine</Tag>
              </div>
              <ul className="slide-body mt-4 space-y-2 text-muted-foreground">
                <li>
                  <span className="mr-2 font-bold text-primary">•</span>
                  Design and refine Generative AI models to create more intelligent and efficient AI-driven solutions.
                </li>
              </ul>
            </Card>

            <Card className="p-7">
              <div className="flex items-center justify-between">
                <span className="slide-subtitle font-bold text-primary">Software Developers</span>
                <Tag>Productivity & APIs</Tag>
              </div>
              <ul className="slide-body mt-4 space-y-2 text-muted-foreground">
                <li>
                  <span className="mr-2 font-bold text-primary">•</span>
                  Utilize AI tools to enhance productivity in development tasks.
                </li>
                <li>
                  <span className="mr-2 font-bold text-primary">•</span>
                  Leverage Generative AI APIs to build AI-powered applications.
                </li>
              </ul>
            </Card>

            <Card className="border-primary p-7">
              <div className="flex items-center justify-between">
                <span className="slide-subtitle font-bold text-primary">Everyone</span>
                <Tag>Everyday Leverage</Tag>
              </div>
              <ul className="slide-body mt-4 space-y-2 text-muted-foreground">
                <li>
                  <span className="mr-2 font-bold text-primary">•</span>
                  In today's AI-centric world, it's crucial for individuals across all professions to grasp the basics of
                  Generative AI and incorporate AI tools into their workflows to boost productivity.
                </li>
              </ul>
            </Card>
          </div>

          <Card className="flex h-full min-h-[540px] flex-col justify-between p-8">
            <div className="slide-caption slide-mono font-bold text-primary">SPECTRUM OF ADOPTION</div>

            <div className="my-6 grid grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center rounded-2xl bg-primary-soft p-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/15 text-4xl">
                  🧠
                </div>
                <div className="slide-caption mt-4 font-bold text-primary-deep">AI / ML Devs</div>
                <div className="mt-1 text-sm text-muted-foreground">Model craft</div>
              </div>

              <div className="flex flex-col items-center rounded-2xl bg-primary-soft p-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/15 text-4xl">
                  💻
                </div>
                <div className="slide-caption mt-4 font-bold text-primary-deep">Software Devs</div>
                <div className="mt-1 text-sm text-muted-foreground">Apps & speed</div>
              </div>

              <div className="flex flex-col items-center rounded-2xl bg-primary-soft p-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/15 text-4xl">
                  🌍
                </div>
                <div className="slide-caption mt-4 font-bold text-primary-deep">Everyone</div>
                <div className="mt-1 text-sm text-muted-foreground">Daily workflows</div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-muted/50 p-5">
              <div className="slide-caption font-bold">Key takeaway</div>
              <p className="slide-caption mt-1 text-muted-foreground">
                From training models to integrating APIs to everyday work — Gen AI meets you where you are.
              </p>
            </div>
          </Card>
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
        <Title kicker="Separating Hype From Reality">AI: Myth vs. Reality</Title>

        <div className="rise grid grid-cols-2 gap-7">
          {/* MYTHS */}
          <div className="slide-card p-6 space-y-4">
            <div className="slide-subtitle font-bold text-destructive border-b border-border pb-3">
              ✕ The Myths
            </div>

            <div className="space-y-4">
              {[
                ["Generative AI is always correct.", "It understands like a human."],
                ["GenAI can think or feel.", "It creates completely original content."],
                ["Anyone can use GenAI without skill.", "It will replace all human jobs."],
                ["AI-generated content is always safe to use.", "Only tech experts can use it."],
              ]
                .flat()
                .map((myth, i) => (
                  <div
                    key={i}
                    className="flex gap-3 border-b border-border/60 pb-3 last:border-0"
                  >
                    <span className="font-bold text-destructive shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="slide-caption font-medium">{myth}</p>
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
                  <p className="slide-caption">{reality}</p>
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
              [
                "Artificial Intelligence",
                "Machines mimicking human intelligence — reasoning, learning, problem solving.",
                "A customer-service chatbot",
              ],
              [
                "Machine Learning",
                "Learns from data instead of being explicitly programmed.",
                "Netflix recommendations",
              ],
              [
                "Deep Learning",
                "Multi-layer neural networks for images, speech and text.",
                "Face unlock on your phone",
              ],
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
              <li>
                <span className="font-bold text-good">✓</span> Explanations, self-testing, research
              </li>
              <li>
                <span className="font-bold text-primary">✕</span> Assignments & topics you're still learning
              </li>
              <li>
                <span className="font-bold text-good">✓</span> Build skills that work with <i>and</i> without AI
              </li>
            </ul>
          </Card>
          <Card>
            <Tag>In a job / freelancing</Tag>
            <ul className="slide-body mt-8 space-y-5">
              <li>
                <span className="font-bold text-good">✓</span> Check which tools are permitted
              </li>
              <li>
                <span className="font-bold text-good">✓</span> Boost productivity — review everything
              </li>
              <li>
                <span className="font-bold text-primary">✕</span> Rely on AI for tasks you know nothing about
              </li>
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
            [
              "LLM",
              "Large Language Model — trained on massive text to understand and generate human-like language.",
            ],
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
            [
              "Multi-modal models",
              "Understand and generate text, images, audio and video together.",
              "Snap a photo of a bug → get the fix",
            ],
            [
              "RAG",
              "Retrieval-Augmented Generation: fetch your documents first, then answer from them.",
              "An open-book exam — fewer hallucinations",
            ],
            [
              "Fine-tuning",
              "Further train a model on specialised data to adapt its style or domain.",
              "Onboarding an employee to your company",
            ],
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
];
