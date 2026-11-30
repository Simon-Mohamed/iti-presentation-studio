import type { SlideDef } from "./slides";
import { SlideLayout, Title } from "./parts";

export const mythVsRealitySlide: SlideDef = {
  title: "AI: Myth vs. Reality",
  notes:
    "ناقش مع الطلاب الخرافات الثمانية. وضّح أن GenAI أداة قوية لكنها ليست واعية أو معصومة من الخطأ. ركّز على أهمية المهارات البشرية، كتابة الـ prompts الجيدة، والتحقق من المخرجات قبل استخدامها.",
  render: (p) => (
    <SlideLayout section="Grounding" page={p}>
      <Title kicker="Separating Hype From Reality">AI: Myth vs. Reality</Title>

      <div className="rise grid grid-cols-2 gap-7">
        {/* MYTHS */}
        <div className="slide-card p-5 space-y-3">
          <div className="slide-subtitle font-bold text-destructive border-b border-border pb-3">
            × The Myths
          </div>

          <div className="space-y-2">
            {[
              ["Generative AI is always correct.", "It understands like a human."],
              ["GenAI can think or feel.", "It creates completely original content."],
              ["Anyone can use GenAI without skill.", "It will replace all human jobs."],
              ["AI-generated content is always safe to use.", "Only tech experts can use it."],
            ]
              .flat()
              .map((myth, i) => (
                <div key={i} className="flex gap-3 border-b border-border/60 pb-2 last:border-0">
                  <span className="font-bold text-destructive shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="slide-caption font-medium">{myth}</p>
                </div>
              ))}
          </div>
        </div>

        {/* REALITY */}
        <div className="slide-card p-5 space-y-3">
          <div className="slide-subtitle font-bold text-primary border-b border-border pb-3">
            ✓ The Reality
          </div>

          <div className="space-y-2">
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
              <div key={i} className="flex gap-3 border-b border-border/60 pb-2 last:border-0">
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
};
