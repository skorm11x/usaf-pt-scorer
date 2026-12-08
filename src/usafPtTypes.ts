export const AGE_GROUPS = [
  "<25",
  "25-29",
  "30-34",
  "35-39",
  "40-44",
  "45-49",
  "50-54",
  "55-59",
  "60+",
] as const;

export type AgeGroup = (typeof AGE_GROUPS)[number];
export type Sex = "male" | "female";

export const CARDIO_COMPONENTS = ["run", "hamr"] as const;
export type CardioComponent = (typeof CARDIO_COMPONENTS)[number];

export const STRENGTH_COMPONENTS = [
  "pushUps",
  "handReleasePushUps",
] as const;
export type StrengthComponent = (typeof STRENGTH_COMPONENTS)[number];

export const CORE_COMPONENTS = [
  "sitUps",
  "crossLegReverseCrunch",
  "plank",
] as const;
export type CoreComponent = (typeof CORE_COMPONENTS)[number];

export type ScoredComponent =
  | CardioComponent
  | StrengthComponent
  | CoreComponent
  | "waistToHeightRatio";

export type ComponentValue = number | string;
export type ComponentUnit = "seconds" | "reps" | "shuttles" | "ratio";

export interface ComponentInput<TComponent extends ScoredComponent = ScoredComponent> {
  component: TComponent;
  /** Timed events accept seconds or "mm:ss"; rep and shuttle events use numbers. */
  value: ComponentValue;
}

export interface ComponentMinimum {
  bound: number;
  inclusive: boolean;
  unit: ComponentUnit;
}

export interface UsafPtAssessmentInput {
  sex: Sex;
  ageGroup: AgeGroup;
  cardio: ComponentInput<CardioComponent>;
  strength: ComponentInput<StrengthComponent>;
  core: ComponentInput<CoreComponent>;
  /** Waist circumference divided by height, in matching units. */
  waistToHeightRatio: number;
}

export type AssessmentCategory =
  | "excellent"
  | "satisfactory"
  | "unsatisfactory";

export interface ComponentScore {
  component: ScoredComponent;
  points: number;
  maxPoints: number;
  minimumMet: boolean;
}

export interface UsafPtAssessmentResult {
  composite: number;
  passed: boolean;
  category: AssessmentCategory;
  components: {
    cardio: ComponentScore;
    strength: ComponentScore;
    core: ComponentScore;
    bodyComposition: ComponentScore;
  };
  failedComponents: ScoredComponent[];
}
