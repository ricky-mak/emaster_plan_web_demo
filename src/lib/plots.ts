import type { Plot, PlotStatus } from "./types";

// Plot data for the SAMPLE real master-plan render (public/master-plan.jpg, 680x435).
// Each lot rectangle is anchored to a building footprint detected in the render, so
// the clickable overlay lines up with the drawing. In production these polygons come
// from the client's CAD/survey (or an admin tracing tool) and live in Strapi's `plot`
// collection; geometry is stored in IMAGE pixel coordinates (top-left origin).

type Pt = [number, number];

interface Seed {
  code: string;
  houseType: string;
  status: PlotStatus;
  points: Pt[];
}

const SEEDS: Seed[] = [
  { code: "V1", houseType: "Vegetable Garden Lot", status: "available", points: [[166, 205], [198, 205], [198, 227], [166, 227]] },
  { code: "V2", houseType: "Vegetable Garden Lot", status: "available", points: [[165, 228], [197, 228], [197, 250], [165, 250]] },
  { code: "V3", houseType: "Vegetable Garden Lot", status: "sold", points: [[163, 253], [195, 253], [195, 275], [163, 275]] },
  { code: "V4", houseType: "Vegetable Garden Lot", status: "available", points: [[164, 273], [196, 273], [196, 295], [164, 295]] },
  { code: "V5", houseType: "Vegetable Garden Lot", status: "reserved", points: [[162, 327], [194, 327], [194, 349], [162, 349]] },
  { code: "V6", houseType: "Vegetable Garden Lot", status: "available", points: [[214, 203], [246, 203], [246, 225], [214, 225]] },
  { code: "V7", houseType: "Vegetable Garden Lot", status: "sold", points: [[214, 229], [246, 229], [246, 251], [214, 251]] },
  { code: "V8", houseType: "Vegetable Garden Lot", status: "reserved", points: [[208, 253], [240, 253], [240, 275], [208, 275]] },
  { code: "V9", houseType: "Vegetable Garden Lot", status: "available", points: [[210, 280], [242, 280], [242, 302], [210, 302]] },
  { code: "V10", houseType: "Vegetable Garden Lot", status: "available", points: [[208, 304], [240, 304], [240, 326], [208, 326]] },
  { code: "V11", houseType: "Vegetable Garden Lot", status: "sold", points: [[250, 205], [282, 205], [282, 227], [250, 227]] },
  { code: "V12", houseType: "Vegetable Garden Lot", status: "available", points: [[249, 229], [281, 229], [281, 251], [249, 251]] },
  { code: "V13", houseType: "Vegetable Garden Lot", status: "available", points: [[249, 257], [281, 257], [281, 279], [249, 279]] },
  { code: "V14", houseType: "Vegetable Garden Lot", status: "available", points: [[247, 282], [279, 282], [279, 304], [247, 304]] },
  { code: "V15", houseType: "Vegetable Garden Lot", status: "sold", points: [[246, 307], [278, 307], [278, 329], [246, 329]] },
  { code: "A1", houseType: "Agriculture Lot", status: "available", points: [[364, 242], [396, 242], [396, 264], [364, 264]] },
  { code: "A2", houseType: "Agriculture Lot", status: "reserved", points: [[363, 265], [395, 265], [395, 287], [363, 287]] },
  { code: "A3", houseType: "Agriculture Lot", status: "available", points: [[363, 291], [395, 291], [395, 313], [363, 313]] },
  { code: "A4", houseType: "Agriculture Lot", status: "sold", points: [[362, 316], [394, 316], [394, 338], [362, 338]] },
  { code: "A5", houseType: "Agriculture Lot", status: "reserved", points: [[403, 243], [435, 243], [435, 265], [403, 265]] },
  { code: "A6", houseType: "Agriculture Lot", status: "available", points: [[402, 265], [434, 265], [434, 287], [402, 287]] },
  { code: "A7", houseType: "Agriculture Lot", status: "available", points: [[401, 289], [433, 289], [433, 311], [401, 311]] },
  { code: "A8", houseType: "Agriculture Lot", status: "sold", points: [[400, 313], [432, 313], [432, 335], [400, 335]] },
  { code: "B1", houseType: "Agriculture Lot", status: "available", points: [[451, 243], [483, 243], [483, 265], [451, 265]] },
  { code: "B2", houseType: "Agriculture Lot", status: "available", points: [[450, 267], [482, 267], [482, 289], [450, 289]] },
  { code: "B3", houseType: "Agriculture Lot", status: "available", points: [[449, 294], [481, 294], [481, 316], [449, 316]] },
  { code: "B4", houseType: "Agriculture Lot", status: "sold", points: [[447, 316], [479, 316], [479, 338], [447, 338]] },
  { code: "B5", houseType: "Agriculture Lot", status: "available", points: [[485, 244], [517, 244], [517, 266], [485, 266]] },
  { code: "B6", houseType: "Agriculture Lot", status: "reserved", points: [[482, 269], [514, 269], [514, 291], [482, 291]] },
  { code: "B7", houseType: "Agriculture Lot", status: "available", points: [[482, 294], [514, 294], [514, 316], [482, 316]] },
  { code: "B8", houseType: "Agriculture Lot", status: "sold", points: [[480, 317], [512, 317], [512, 339], [480, 339]] },
  { code: "F1", houseType: "Fruit Garden Lot", status: "reserved", points: [[534, 242], [566, 242], [566, 264], [534, 264]] },
  { code: "F2", houseType: "Fruit Garden Lot", status: "available", points: [[529, 268], [561, 268], [561, 290], [529, 290]] },
  { code: "F3", houseType: "Fruit Garden Lot", status: "available", points: [[528, 296], [560, 296], [560, 318], [528, 318]] },
  { code: "F4", houseType: "Fruit Garden Lot", status: "sold", points: [[528, 320], [560, 320], [560, 342], [528, 342]] },
  { code: "F5", houseType: "Fruit Garden Lot", status: "available", points: [[528, 341], [560, 341], [560, 363], [528, 363]] },
];

const TYPE_META: Record<string, { base: number; area: string; floors: number }> = {
  "Vegetable Garden Lot": { base: 45_000, area: "8×18 m", floors: 1 },
  "Agriculture Lot": { base: 60_000, area: "12×24 m", floors: 1 },
  "Fruit Garden Lot": { base: 52_000, area: "10×20 m", floors: 1 },
};

export function generatePlots(): Plot[] {
  return SEEDS.map((seed, i) => {
    const meta = TYPE_META[seed.houseType];
    return {
      id: i + 1,
      documentId: `plot_${seed.code}`,
      code: seed.code,
      block: seed.code[0],
      houseType: seed.houseType,
      status: seed.status,
      price: meta.base + ((i * 2_500) % 20_000),
      area: meta.area,
      floors: meta.floors,
      geometry: { points: seed.points },
    };
  });
}
