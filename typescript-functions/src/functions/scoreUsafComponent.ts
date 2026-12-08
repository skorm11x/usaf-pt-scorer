import { Double } from "@osdk/functions";

export interface UsafComponentResult {
  component: string;
  points: Double;
  maxPoints: Double;
  minimumMet: boolean;
}

export default function scoreUsafComponent(
  _sex: string,
  _ageGroup: string,
  _component: string,
  _value: Double,
): UsafComponentResult {
  throw new Error(
    "USAF PFRA scoring is not available yet: verified scoring tables have not been added.",
  );
}
