import {
  LearnerMemory,
  MemoryCategory,
} from "../domain/personalization";

export interface MemoryControlPreferences {
  memoryEnabled: boolean;
  allowedCategories: MemoryCategory[];
  allowConversationSummaries: boolean;
  allowWeaknessTracking: boolean;
}

export const defaultMemoryControls:
  MemoryControlPreferences = {
    memoryEnabled: true,
    allowedCategories: [
      "learning_goal",
      "preference",
      "strength",
      "weakness",
      "completed_milestone",
    ],
    allowConversationSummaries: true,
    allowWeaknessTracking: true,
  };

export function filterByMemoryControls(
  memories: LearnerMemory[],
  controls: MemoryControlPreferences
): LearnerMemory[] {
  if (!controls.memoryEnabled) {
    return [];
  }

  return memories.filter((memory) => {
    if (
      memory.category === "conversation_summary" &&
      !controls.allowConversationSummaries
    ) {
      return false;
    }

    if (
      memory.category === "weakness" &&
      !controls.allowWeaknessTracking
    ) {
      return false;
    }

    return controls.allowedCategories.includes(
      memory.category
    );
  });
}

export function createMemoryExport(
  memories: LearnerMemory[]
): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      memories,
    },
    null,
    2
  );
}
