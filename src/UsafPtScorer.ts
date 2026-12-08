import type {
  ComponentMinimum,
  ComponentInput,
  ComponentScore,
  ScoredComponent,
  Sex,
  UsafPtAssessmentInput,
  UsafPtAssessmentResult,
} from "./usafPtTypes.js";

export class ScoringDataUnavailableError extends Error {
  constructor() {
    super(
      "USAF PFRA scoring is not available yet: verified scoring tables have not been added.",
    );
    this.name = "ScoringDataUnavailableError";
  }
}

export class UsafPtScorer {
  static scoreAssessment(
    _assessment: UsafPtAssessmentInput,
  ): UsafPtAssessmentResult {
    throw new ScoringDataUnavailableError();
  }

  static scoreComponent(
    _sex: Sex,
    _ageGroup: UsafPtAssessmentInput["ageGroup"],
    _input: ComponentInput,
  ): ComponentScore {
    throw new ScoringDataUnavailableError();
  }

  static componentMinimum(
    _sex: Sex,
    _ageGroup: UsafPtAssessmentInput["ageGroup"],
    _component: ScoredComponent,
  ): ComponentMinimum {
    throw new ScoringDataUnavailableError();
  }
}
