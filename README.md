# USAF PT Scorer

TypeScript package scaffold for United States Air Force Physical Fitness
Readiness Assessment (PFRA) scoring. The intended package name is
`@skorm11x/usaf-pt-scorer`; Foundry-compatible function source is provided in
`typescript-functions/`.

> **Not ready for scoring or operational use.** The current version defines
> the API shape only. Scoring calls throw `ScoringDataUnavailableError` until
> the complete official scoring tables are verified and implemented.

## Planned scoring model

The 2026 PFRA uses a 100-point composite:

| Component | Available events | Maximum |
|---|---|---:|
| Cardio | 2-mile run or 20m HAMR | 50 |
| Strength | Push-ups or hand-release push-ups | 15 |
| Core | Sit-ups, cross-leg reverse crunch, or forearm plank | 15 |
| Body composition | Waist-to-height ratio | 20 |

Age bands and event options are represented by exported TypeScript types.
This scaffold does not yet include scoring thresholds, score categories, or
minimums; those must be confirmed against the official tables before release.

## Install

Once a verified release is published:

```bash
npm install @skorm11x/usaf-pt-scorer
```

## API shape

```ts
import { UsafPtScorer } from "@skorm11x/usaf-pt-scorer";

const result = UsafPtScorer.scoreAssessment({
  sex: "male",
  ageGroup: "<25",
  cardio: { component: "run", value: "14:00" },
  strength: { component: "pushUps", value: 50 },
  core: { component: "plank", value: "2:30" },
  waistToHeightRatio: 0.48,
});
```

The example currently throws `ScoringDataUnavailableError`; it documents the
planned input contract and does not produce a score.

## Foundry

Copy the contents of `typescript-functions/src/` into a Foundry TypeScript
functions repository. `scoreUsafAssessment` and `scoreUsafComponent` are
present as integration stubs and throw until scoring tables are implemented.
Adjust `@osdk/functions` imports to match the Foundry API version in use.

## Official sources

- [AFPC 2026 PFRA scoring charts](https://www.afpc.af.mil/Portals/70/documents/FITNESS/Tab%202.%20PFRA%20Scoring%20Charts,%20cao%2017%20Mar%2026.pdf)
- [AFMAN 36-2905](https://static.e-publishing.af.mil/production/1/af_a1/publication/afman36-2905/dafman36-2905.pdf)

The official chart endpoints were not accessible during scaffold setup. The
third-party chart transcription is not used as a scoring-data source.

## Development

```bash
npm install
npm run typecheck
npm test
npm run build
```
