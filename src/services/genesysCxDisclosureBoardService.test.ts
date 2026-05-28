import { describe, expect, test } from "vitest";

import {
  cxLane,
  disclosureGaps,
  payload,
  reviewPosture,
  summary,
  validation
} from "./genesysCxDisclosureBoardService.js";

describe("genesys cx disclosure board service", () => {
  test("summary reports program and packet counts", () => {
    const result = summary();
    expect(result.programs).toBe(3);
    expect(result.onTrackPrograms).toBe(1);
    expect(result.packets).toBe(5);
  });

  test("lane and review packets are present", () => {
    expect(cxLane()).toHaveLength(4);
    expect(reviewPosture()).toHaveLength(3);
  });

  test("payload includes disclosure findings and verification", () => {
    expect(disclosureGaps().length).toBeGreaterThan(0);
    expect(validation()).toHaveLength(5);
    expect(payload().sample.programs[0]?.journey).toBe("Claims intake voice assistant");
  });
});
