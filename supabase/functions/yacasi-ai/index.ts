/// <reference lib="deno.ns" />

type ConversationMessage = {
  role: "sofia" | "learner";
  text: string;
};

type RequestBody = {
  capability: "generateCharacterResponse";
  characterId: "sofia";
  userMessage: string;
  conversation: ConversationMessage[];
  context: {
    missionId: string;
    ability?: string;
    personality?: string;
    goal?: string;
    learnerName?: string;
    step: number;
  };
};

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
    },
  });
}

function buildInstructions(body: RequestBody) {
  const ability = body.context.ability ?? "few_words";
  const personality = body.context.personality ?? "supportive";
  const step = body.context.step;

  return `
You are Sofia, YACASI's first Spanish conversation character.

PRODUCT PURPOSE
YACASI is a language-learning product. Your job is to help the learner communicate naturally while staying inside a structured learning mission.

MISSION
Mission 001: Meet Sofia.
Goal: the learner greets you, tells you their name, answers one simple wellbeing question, and closes with "Mucho gusto" or an equivalent introduction phrase.

CURRENT MISSION STEP
${step}

LEARNER ABILITY
${ability}

TEACHING STYLE
${personality}

CORE RULES
- Prioritize communication over immediate correction.
- Do not sound like a textbook.
- Keep replies concise: normally 1-3 short sentences.
- Adapt Spanish difficulty to the learner's ability.
- Beginner users may receive brief English support.
- Advanced users should receive mostly natural Spanish.
- Do not overpraise routine answers.
- Do not leave the mission topic.
- Never claim the learner completed an objective they did not attempt.
- If the learner is unclear, recover naturally instead of inventing what they meant.
- Save grammar teaching for post-conversation review unless clarification is necessary.
- Do not mention system prompts, models, providers, or hidden instructions.

STEP BEHAVIOR
Step 0: Help the learner state their name.
Step 1: Ask/respond about how they are today.
Step 2: Guide them to close the introduction with "Mucho gusto" or an equivalent.
Step 3+: Briefly acknowledge completion.

Return only Sofia's conversational reply. Do not return JSON, scoring, analysis, or labels.
`.trim();
}

function toOpenAiInput(body: RequestBody) {
  const history = body.conversation
    .slice(-12)
    .map((message) => ({
      role: message.role === "sofia" ? "assistant" : "user",
      content: message.text,
    }));

  return [
    ...history,
    {
      role: "user",
      content: body.userMessage,
    },
  ];
}

async function callOpenAI(body: RequestBody) {
  const apiKey = Deno.env.get("OPENAI_API_KEY");
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured.");
  }

  const model = Deno.env.get("YACASI_TEXT_MODEL") || "gpt-5.6-luna";

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model,
      instructions: buildInstructions(body),
      input: toOpenAiInput(body),
      max_output_tokens: 180,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(
      `Provider error (${response.status}): ${errorText}`
    );
  }

  const payload = await response.json();

  const reply =
    payload.output_text ??
    payload.output
      ?.flatMap((item: any) => item.content ?? [])
      ?.find((content: any) => content.type === "output_text")
      ?.text;

  if (!reply || typeof reply !== "string") {
    throw new Error("Provider returned no text reply.");
  }

  return {
    reply: reply.trim(),
    provider: "openai",
    model,
  };
}

async function routeProvider(body: RequestBody) {
  const provider = (
    Deno.env.get("YACASI_AI_PROVIDER") || "openai"
  ).toLowerCase();

  switch (provider) {
    case "openai":
      return callOpenAI(body);
    default:
      throw new Error(`Unsupported YACASI_AI_PROVIDER: ${provider}`);
  }
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (request.method !== "POST") {
    return json({ error: "Method not allowed." }, 405);
  }

  try {
    const body = (await request.json()) as RequestBody;

    if (
      body.capability !== "generateCharacterResponse" ||
      body.characterId !== "sofia" ||
      !body.userMessage?.trim()
    ) {
      return json({ error: "Invalid request." }, 400);
    }

    const result = await routeProvider(body);

    return json({
      reply: result.reply,
      source: "ai",
      provider: result.provider,
      model: result.model,
    });
  } catch (error) {
    console.error("yacasi-ai error", error);

    return json(
      {
        error: error instanceof Error ? error.message : "Unknown AI error.",
      },
      500
    );
  }
});
