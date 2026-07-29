import {
  PronunciationAssessment,
  PronunciationMetric,
  TranscriptionResult,
  WordPronunciationScore,
} from "../../domain/speech";
import {
  PronunciationRequest,
  SpeechProvider,
  TranscriptionRequest,
} from "./speechProvider";

function words(value: string): string[] {
  return value
    .trim()
    .split(/\s+/)
    .map((word) => word.replace(/[^\p{L}\p{N}'-]/gu, ""))
    .filter(Boolean);
}

function similarity(a: string, b: string): number {
  const left = words(a.toLocaleLowerCase());
  const right = words(b.toLocaleLowerCase());

  if (!right.length) return left.length ? 65 : 0;

  const rightSet = new Set(right);
  const matches = left.filter((word) => rightSet.has(word)).length;
  return Math.round((matches / right.length) * 100);
}

function buildMetrics(
  transcript: string,
  referenceText: string | undefined,
  durationMs?: number
): PronunciationMetric[] {
  const transcriptWords = words(transcript);
  const accuracy = referenceText
    ? Math.max(35, similarity(transcript, referenceText))
    : Math.min(95, 55 + transcriptWords.length * 3);

  const durationMinutes = durationMs ? durationMs / 60000 : 0;
  const wordsPerMinute =
    durationMinutes > 0 ? transcriptWords.length / durationMinutes : 90;

  const pace = Math.max(
    40,
    Math.min(100, 100 - Math.abs(wordsPerMinute - 115) * 0.45)
  );

  const fluency = Math.round(
    Math.max(45, Math.min(98, 60 + transcriptWords.length * 2))
  );
  const completeness = referenceText
    ? Math.max(30, similarity(transcript, referenceText))
    : Math.min(100, 65 + transcriptWords.length * 2);
  const prosody = Math.round((fluency + pace) / 2);

  return [
    {
      name: "accuracy",
      score: Math.round(accuracy),
      feedback: {
        en: "Focus on matching the target sounds and word endings.",
        es: "Concéntrese en igualar los sonidos y las terminaciones de las palabras.",
      },
    },
    {
      name: "fluency",
      score: fluency,
      feedback: {
        en: "Connect words naturally and reduce long pauses.",
        es: "Conecte las palabras de forma natural y reduzca las pausas largas.",
      },
    },
    {
      name: "completeness",
      score: Math.round(completeness),
      feedback: {
        en: "Include every important word in the response.",
        es: "Incluya cada palabra importante en la respuesta.",
      },
    },
    {
      name: "prosody",
      score: prosody,
      feedback: {
        en: "Use natural rhythm, stress, and sentence melody.",
        es: "Use un ritmo, énfasis y entonación naturales.",
      },
    },
    {
      name: "pace",
      score: Math.round(pace),
      feedback: {
        en: "Aim for a clear, steady speaking pace.",
        es: "Mantenga un ritmo claro y constante al hablar.",
      },
    },
  ];
}

function scoreWords(
  transcript: string,
  referenceText?: string
): WordPronunciationScore[] {
  const spoken = words(transcript);
  const expected = words(referenceText ?? transcript);

  return expected.map((word, index) => {
    const actual = spoken[index];
    const exact =
      actual?.toLocaleLowerCase() === word.toLocaleLowerCase();

    return {
      word: actual ?? word,
      expected: word,
      score: exact ? 95 : actual ? 68 : 35,
      issue: exact ? undefined : actual ? "substitution" : "omission",
    };
  });
}

export const deterministicSpeechProvider: SpeechProvider = {
  async transcribe(request: TranscriptionRequest): Promise<TranscriptionResult> {
    const fileName = request.audioUri.split("/").pop() ?? "recording";

    return {
      transcript:
        request.language === "en"
          ? "I need help with this situation."
          : "Necesito ayuda con esta situación.",
      language: request.language,
      confidence: 0.82,
      durationMs: request.durationMs,
    };
  },

  async assessPronunciation(
    request: PronunciationRequest
  ): Promise<PronunciationAssessment> {
    const metrics = buildMetrics(
      request.transcript,
      request.referenceText,
      request.durationMs
    );
    const overallScore = Math.round(
      metrics.reduce((sum, metric) => sum + metric.score, 0) /
        metrics.length
    );
    const sorted = [...metrics].sort((a, b) => b.score - a.score);

    return {
      overallScore,
      transcript: request.transcript,
      referenceText: request.referenceText,
      metrics,
      words: scoreWords(request.transcript, request.referenceText),
      strongestArea: sorted[0].name,
      focusArea: sorted[sorted.length - 1].name,
    };
  },
};
