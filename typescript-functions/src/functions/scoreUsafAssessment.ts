import { Double } from "@osdk/functions";

export interface UsafAssessmentResult {
  composite: Double;
  passed: boolean;
  category: string;
  cardioPoints: Double;
  strengthPoints: Double;
  corePoints: Double;
  bodyCompositionPoints: Double;
  failedComponents: string[];
}

export default function scoreUsafAssessment(
  _sex: string,
  _ageGroup: string,
  _cardioComponent: string,
  _cardioValue: Double,
  _strengthComponent: string,
  _strengthValue: Double,
  _coreComponent: string,
  _coreValue: Double,
  _waistToHeightRatio: Double,
): UsafAssessmentResult {
  throw new Error(
    "USAF PFRA scoring is not available yet: verified scoring tables have not been added.",
  );
}
