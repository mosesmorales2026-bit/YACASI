import { router, useLocalSearchParams } from "expo-router";
import { Neighborhood } from "../src/features/neighborhood/Neighborhood";
import { worldDirection } from "../src/features/neighborhood/worldModel";
import { resolveWorldDirection } from "../src/features/neighborhood/learning";
import { useAuth } from "../src/providers/AuthProvider";

export default function LanguageWorldScreen() {
  const params = useLocalSearchParams<{ native?: string; learning?: string; goal?: string; ability?: string; personality?: string }>();
  const { learner, session } = useAuth();
  const direction = resolveWorldDirection(params.native, params.learning, learner ? worldDirection(learner.nativeLanguage, learner.learningLanguage) : undefined);
  const scope = session?.user.id ?? "guest";
  return <Neighborhood key={`${scope}:${direction.learning}`} direction={direction} scope={scope}
    onBack={()=>router.canGoBack()?router.back():router.replace("/")}
    onLegacy={()=>router.push({pathname:"/cafe",params:{...params,native:direction.native,learning:direction.learning}})}/>;
}
