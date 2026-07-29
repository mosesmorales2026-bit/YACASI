import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../providers/AuthProvider";
import { buildVocabularyReviewQueue, VocabularyReviewItem } from "../services/vocabulary/reviewQueue";
import { listVocabularyMastery } from "../services/vocabulary/masteryRepository";

export function useVocabularyReview() {
  const { learner } = useAuth();
  const [items, setItems] = useState<VocabularyReviewItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!learner) {
      setItems([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const mastery = await listVocabularyMastery(learner.id);
      setItems(
        buildVocabularyReviewQueue(
          learner.learningLanguage,
          mastery
        )
      );
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Unable to load vocabulary review."
      );
    } finally {
      setIsLoading(false);
    }
  }, [learner]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { items, isLoading, error, refresh };
}
