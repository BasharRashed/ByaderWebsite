import { describe, expect, it } from "vitest";
import { cinematicFrame, cinematicSpaces } from "./tour-cinematic";
import { photoPointToPosition, tourPhotoPoints } from "./tour-positions";

describe("cinematic-to-explore handoff", () => {
  it("does not offer exploration until the complete turn", () => {
    expect(cinematicFrame(0).readyToExplore).toBe(false);
    expect(cinematicFrame(0.5).readyToExplore).toBe(false);
    expect(cinematicFrame(0.999).readyToExplore).toBe(false);
  });
  it("offers explicit entry after a full 360-degree turn, back at the main hall", () => {
    expect(cinematicFrame(1).readyToExplore).toBe(true);
    expect(cinematicFrame(1).yaw).toBe(2 * Math.PI);
    expect(cinematicSpaces[cinematicFrame(1).chapter]?.title).toBe("المساحة الكبيرة");
  });
  it("returns to cinematic mode when scrolling back", () => {
    expect(cinematicFrame(1).readyToExplore).toBe(true);
    expect(cinematicFrame(0.9).readyToExplore).toBe(false);
  });
  it.each([
    ["المكتب", tourPhotoPoints.hallOffice],
    ["الغرس", tourPhotoPoints.hallGhars],
    ["الخابية", tourPhotoPoints.hallKhabia],
    ["الحصاد", tourPhotoPoints.hallHasad],
  ])("shows %s when facing its approved doorway", (title, point) => {
    const yaw = photoPointToPosition(point).yaw;
    const progress = ((yaw + 2 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI);
    expect(cinematicSpaces[cinematicFrame(progress).chapter]?.title).toBe(title);
  });
});