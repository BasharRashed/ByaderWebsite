import { describe, expect, it } from "vitest";
import { photoPointToPosition, tourPhotoPoints } from "./tour-positions";

describe("approved starting-view geography", () => {
  it("swaps الغرس and الخابية without moving the other doors", () => {
    expect(tourPhotoPoints.hallGhars).toEqual({ x: 0.873, y: 0.52 });
    expect(tourPhotoPoints.hallKhabia).toEqual({ x: 0.14, y: 0.53 });
  });
  it("places الحصاد left of the forward projector screen", () => {
    expect(photoPointToPosition(tourPhotoPoints.hallHasad).yaw).toBeLessThan(0);
    expect(photoPointToPosition(tourPhotoPoints.hallScreen).yaw).toBe(0);
  });
  it("places the secretary workspace to the right", () => {
    expect(photoPointToPosition(tourPhotoPoints.hallOffice).yaw).toBeGreaterThan(0);
  });
  it("places the seating to the right, not the left", () => {
    expect(photoPointToPosition(tourPhotoPoints.hallSeating).yaw).toBeGreaterThan(0);
  });
  it("anchors the الحصاد return door on the confirmed white section", () => {
    expect(tourPhotoPoints.hasadHall).toEqual({ x: 0.484, y: 0.51 });
  });
});