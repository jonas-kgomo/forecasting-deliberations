export type Stakes = "street" | "work" | "forecast";

export type Tag = "irc" | "humanitarian" | "biosecurity";

export type ForecastRating = {
  id: string;
  who: string;
  outcome: string;
  withSystem: number;
  withoutSystem: number;
  spread?: number;
};

export type Signal = {
  id: string;
  who: string;
  place: string;
  text: string;
  source: "platform" | "field";
  permission?: string;
  composite?: boolean;
};

export type Question = {
  slug: string;
  title: string;
  about: string;
  ask: string;
  distillation: string;
  stakes: Stakes;
  tags?: Tag[];
  sampleForecast?: { outcome: string; withSystem: number; withoutSystem: number };
  places: { name: string; x: number; y: number }[];
  cover: "drones" | "clinic" | "warning" | "line" | "water" | "street" | "cash" | "mentor" | "chat" | "hire" | "benefit" | "screen" | "bench";
  prompt: string;
  expert: { role: string; line: string; risk: string };
  signals: Signal[];
};

export const stakesFilters: { value: Stakes; label: string; short: string; blurb: string }[] = [
  {
    value: "street",
    short: "Street",
    label: "Street, patrols, a named door",
    blurb: "A risk score, a drone, or a help chat that named a clinic.",
  },
  {
    value: "work",
    short: "Work",
    label: "Work, wages, a hold",
    blurb: "Hiring, benefits, a clinic bed, a night shift, a teacher’s phone, or a security hold.",
  },
  {
    value: "forecast",
    short: "Forecast",
    label: "Forecasts and warnings",
    blurb: "Drought cash, a flood warning, a seasonal outlook, or work booked before a biosecurity review.",
  },
];

export function stakesShort(stakes: Stakes) {
  return stakesFilters.find((item) => item.value === stakes)?.short ?? stakes;
}

export function stakesLabel(stakes: Stakes) {
  return stakesFilters.find((item) => item.value === stakes)?.label ?? stakes;
}

export function stakesBlurb(stakes: Stakes) {
  return stakesFilters.find((item) => item.value === stakes)?.blurb ?? "";
}

export const tagFilters: { value: Tag; label: string }[] = [
  { value: "humanitarian", label: "Humanitarian" },
  { value: "irc", label: "IRC" },
  { value: "biosecurity", label: "Biosecurity" },
];

export function tagLabel(tag: Tag) {
  return tagFilters.find((item) => item.value === tag)?.label ?? tag;
}

export function placeLine(question: Question) {
  return question.places.map((item) => item.name).join(" · ");
}
