import { describe, expect, it } from "vitest";
import {
  ScoringDataUnavailableError,
  UsafPtScorer,
} from "../src/index.js";

describe("UsafPtScorer scaffold", () => {
  it("fails explicitly until verified scoring tables are included", () => {
    expect(() =>
      UsafPtScorer.scoreComponent("male", "<25", {
        component: "run",
        value: "14:00",
      }),
    ).toThrow(ScoringDataUnavailableError);
  });
});
