import { describe, it, expect } from "vitest";
import {
  EMPTY_TRIP,
  validateTrip,
  toIsoWithOffset,
  buildRecommendationRequest,
} from "../utilities/validation";

const NOW = new Date("2026-12-01T08:00:00-06:00");
const VALID = {
  building_id: "B1",
  starting_location_id: "S1",
  class_start_time: "2026-12-01T10:00",
  permit_type: "Student",
};

describe("validateTrip", () => {
  it("reports every missing field on an empty form", () => {
    const errors = validateTrip(EMPTY_TRIP, NOW);
    expect(Object.keys(errors).sort()).toEqual(
      ["building_id", "class_start_time", "permit_type", "starting_location_id"]
    );
  });

  it("accepts a complete, future trip", () => {
    expect(validateTrip(VALID, NOW)).toEqual({});
  });

  it("rejects a missing destination", () => {
    const errors = validateTrip({ ...VALID, building_id: "" }, NOW);
    expect(errors.building_id).toMatch(/destination building/i);
  });

  it("rejects a missing starting point", () => {
    const errors = validateTrip({ ...VALID, starting_location_id: "" }, NOW);
    expect(errors.starting_location_id).toMatch(/starting from/i);
  });

  it("rejects a class time in the past", () => {
    const errors = validateTrip({ ...VALID, class_start_time: "2026-11-30T10:00" }, NOW);
    expect(errors.class_start_time).toMatch(/future/i);
  });

  it("rejects a class time equal to now", () => {
    const errors = validateTrip({ ...VALID, class_start_time: "2026-12-01T08:00" }, NOW);
    expect(errors.class_start_time).toMatch(/future/i);
  });

  it("rejects an unreadable date", () => {
    const errors = validateTrip({ ...VALID, class_start_time: "not-a-date" }, NOW);
    expect(errors.class_start_time).toMatch(/isn't valid/i);
  });
});

describe("toIsoWithOffset", () => {
  it("adds seconds and the Chicago winter offset", () => {
    expect(toIsoWithOffset("2026-12-01T10:00")).toBe("2026-12-01T10:00:00-06:00");
  });

  it("uses the daylight-saving offset in summer", () => {
    expect(toIsoWithOffset("2026-07-01T10:00")).toBe("2026-07-01T10:00:00-05:00");
  });
});

describe("buildRecommendationRequest", () => {
  it("matches the API contract field names exactly", () => {
    expect(buildRecommendationRequest(VALID)).toEqual({
      building_id: "B1",
      starting_location_id: "S1",
      class_start_time: "2026-12-01T10:00:00-06:00",
      permit_type: "Student",
    });
  });
});