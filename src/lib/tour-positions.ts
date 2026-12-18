// Normalized points measured on the full equirectangular photos, not the viewport.
export const tourPhotoPoints = {
  hallHasad: { x: 0.39, y: 0.52 },
  hallOffice: { x: 0.607, y: 0.52 },
  hallGhars: { x: 0.873, y: 0.52 },
  hallKhabia: { x: 0.14, y: 0.53 },
  hallScreen: { x: 0.5, y: 0.48 },
  hallSeating: { x: 0.785, y: 0.66 },
  hasadHall: { x: 0.484, y: 0.51 },
  hasadBoard: { x: 0.64, y: 0.54 },
  hasadDesks: { x: 0.3, y: 0.66 },
  khabiaHall: { x: 0.995, y: 0.54 },
  khabiaTable: { x: 0.5, y: 0.67 },
  khabiaKitchen: { x: 0.61, y: 0.57 },
} as const;

export function photoPointToPosition(point: { x: number; y: number }) {
  return { yaw: (point.x - 0.5) * 2 * Math.PI, pitch: (0.5 - point.y) * Math.PI };
}