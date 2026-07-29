import {
  LearnerMemory,
  MemoryCategory,
  MemorySensitivity,
} from "../domain/personalization";

const durableCategories: MemoryCategory[] = [
  "learning_goal",
  "preference",
  "strength",
  "weakness",
  "completed_milestone",
];

const restrictedPatterns = [
  /password/i,
  /social security/i,
  /credit card/i,
  /bank account/i,
  /medical diagnosis/i,
  /immigration status/i,
];

export function classifyMemorySensitivity(
  content: string
): MemorySensitivity {
  if (
    restrictedPatterns.some((pattern) =>
      pattern.test(content)
    )
  ) {
    return "restricted";
  }

  if (
    /health|religion|politic|sexual|legal issue/i.test(
      content
    )
  ) {
    return "sensitive";
  }

  return "standard";
}

export function shouldPersistMemory(
  memory: LearnerMemory
): boolean {
  if (memory.sensitivity === "restricted") {
    return false;
  }

  if (memory.confidence < 0.65) {
    return false;
  }

  return durableCategories.includes(memory.category);
}

export function defaultMemoryExpiration(
  category: MemoryCategory
): string | undefined {
  const now = new Date();

  if (category === "recent_context") {
    now.setDate(now.getDate() + 14);
    return now.toISOString();
  }

  if (category === "conversation_summary") {
    now.setDate(now.getDate() + 90);
    return now.toISOString();
  }

  return undefined;
}

export function redactMemoryForPrompt(
  memory: LearnerMemory
): LearnerMemory | null {
  if (memory.sensitivity === "restricted") {
    return null;
  }

  if (memory.sensitivity === "sensitive") {
    return {
      ...memory,
      content:
        "Sensitive learner preference exists; do not expose details.",
    };
  }

  return memory;
}
