export { UsafPtScorer, ScoringDataUnavailableError } from "./UsafPtScorer.js";
export {
  AGE_GROUPS,
  CARDIO_COMPONENTS,
  CORE_COMPONENTS,
  STRENGTH_COMPONENTS,
} from "./usafPtTypes.js";
export type {
  AgeGroup,
  AssessmentCategory,
  CardioComponent,
  ComponentInput,
  ComponentMinimum,
  ComponentScore,
  ComponentUnit,
  ComponentValue,
  CoreComponent,
  ScoredComponent,
  Sex,
  StrengthComponent,
  UsafPtAssessmentInput,
  UsafPtAssessmentResult,
} from "./usafPtTypes.js";

export const OFFICIAL_SOURCES = {
  scoringCharts:
    "https://www.afpc.af.mil/Portals/70/documents/FITNESS/Tab%202.%20PFRA%20Scoring%20Charts,%20cao%2017%20Mar%2026.pdf",
  afman:
    "https://static.e-publishing.af.mil/production/1/af_a1/publication/afman36-2905/dafman36-2905.pdf",
} as const;
