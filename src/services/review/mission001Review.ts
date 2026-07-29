import { ConversationReview, ReviewCorrection } from "./types";

type ReviewMessage = { role: "sofia" | "learner"; text: string; };
type AssistanceCounts = {
  hints: number; translations: number; repeats: number; slows: number;
};

function buildCorrections(messages: ReviewMessage[]): ReviewCorrection[] {
  const corrections: ReviewCorrection[] = [];

  for (const message of messages.filter(m => m.role === "learner")) {
    const text = message.text.trim();

    if (/^yo\s+soy\s+/i.test(text)) {
      corrections.push({
        original: text,
        improved: text.replace(/^yo\s+soy\s+/i, "Soy "),
        explanation: "Spanish often drops the subject pronoun when the verb already makes the subject clear.",
        category: "naturalness",
      });
    }

    if (/^mi\s+nombre\s+es\s+/i.test(text)) {
      corrections.push({
        original: text,
        improved: text.replace(/^mi\s+nombre\s+es\s+/i, "Me llamo "),
        explanation: "“Mi nombre es…” is correct, but “Me llamo…” is usually more natural for introductions.",
        category: "naturalness",
      });
    }

    if (/^i('?m| am)\s+/i.test(text)) {
      const name = text.replace(/^i('?m| am)\s+/i, "").trim();
      if (name) {
        corrections.push({
          original: text,
          improved: `Me llamo ${name}.`,
          explanation: "You communicated successfully. In Spanish, “Me llamo…” is a natural way to introduce yourself.",
          category: "vocabulary",
        });
      }
    }

    if (/^good$/i.test(text) || /^i('?m| am) good/i.test(text)) {
      corrections.push({
        original: text,
        improved: "Estoy bien.",
        explanation: "For “How are you?”, “Estoy bien” is a simple natural Spanish response.",
        category: "vocabulary",
      });
    }

    if (/nice to meet you/i.test(text)) {
      corrections.push({
        original: text,
        improved: "Mucho gusto.",
        explanation: "“Mucho gusto” is the standard phrase for “Nice to meet you.”",
        category: "vocabulary",
      });
    }
  }

  return corrections.slice(0, 3);
}

function assistanceInsight(c: AssistanceCounts): string {
  const total = c.hints + c.translations + c.repeats + c.slows;
  if (total === 0) return "You completed the mission without using assistance.";

  const options = [
    ["hints", c.hints],
    ["translations", c.translations],
    ["repeats", c.repeats],
    ["slow replays", c.slows],
  ] as const;

  const most = [...options].sort((a, b) => b[1] - a[1])[0];
  return `You used ${most[0]} the most (${most[1]} time${most[1] === 1 ? "" : "s"}).`;
}

export function buildMission001Review(
  messages: ReviewMessage[],
  assistance: AssistanceCounts
): ConversationReview {
  const corrections = buildCorrections(messages);
  const nextPractice: string[] = [];

  if (assistance.translations > 0)
    nextPractice.push("Practice understanding greetings without translation.");
  if (assistance.repeats > 0 || assistance.slows > 0)
    nextPractice.push("Practice listening to short introductions at normal speed.");
  if (corrections.some(c => c.category === "vocabulary"))
    nextPractice.push("Repeat the key introduction phrases aloud.");
  if (nextPractice.length === 0)
    nextPractice.push("Repeat the introduction once more with less hesitation.");

  return {
    missionId: "001",
    summary: "You successfully met Sofia and completed your first Spanish introduction.",
    strengths: [
      "You completed a basic introduction with Sofia.",
      "You responded to a simple social question.",
      "You stayed in the conversation through the full mission.",
    ],
    corrections,
    nextPractice: nextPractice.slice(0, 3),
    assistanceInsight: assistanceInsight(assistance),
  };
}
