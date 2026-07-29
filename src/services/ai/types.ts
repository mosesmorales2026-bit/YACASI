export type AiConversationMessage = {
  role: "sofia" | "learner";
  text: string;
};

export type AiMissionContext = {
  missionId: string;
  ability?: string;
  personality?: string;
  goal?: string;
  learnerName?: string;
  step: number;
};

export type AiConversationRequest = {
  capability: "generateCharacterResponse";
  characterId: "sofia";
  userMessage: string;
  conversation: AiConversationMessage[];
  context: AiMissionContext;
};

export type AiConversationResponse = {
  reply: string;
  source: "ai" | "local";
  provider?: string;
  model?: string;
};
