import { CefrLevel, SupportedLanguage } from "./product";
import { PlacementEvidence } from "../services/placement/placementEngine";
export type PlacementSessionStatus="not_started"|"in_progress"|"completed"|"abandoned";
export interface PlacementSession {id:string;learnerId:string;language:SupportedLanguage;status:PlacementSessionStatus;currentStep:number;totalSteps:number;startedAt:string;completedAt?:string;evidence?:PlacementEvidence;resultLevel?:CefrLevel;resultScore?:number;startingMissionSequence?:number;}
export interface PlacementQuestion {id:string;category:"comprehension"|"grammar"|"vocabulary"|"fluency"|"taskCompletion";prompt:{en:string;es:string};responseType:"multiple_choice"|"spoken"|"free_text";choices?:{id:string;label:{en:string;es:string};score:number}[];maxScore:number;}
export interface PlacementAnswer {questionId:string;category:PlacementQuestion["category"];rawScore:number;maxScore:number;responseText?:string;}
