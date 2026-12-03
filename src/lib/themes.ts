export const THEME_IDS = [
  "navy-gold",
  "charcoal-amber",
  "cream-burgundy",
] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export type ThemeMeta = {
  id: ThemeId;
  route: "/v1" | "/v2" | "/v3";
  name: string;
  label: string;
  swatches: [string, string, string];
  summary: string;
};

export const THEMES: Record<ThemeId, ThemeMeta> = {
  "navy-gold": {
    id: "navy-gold",
    route: "/v1",
    name: "Soft Navy & Gold",
    label: "v1",
    swatches: ["#EEF2F7", "#9C8230", "#243447"],
    summary: "Light navy-tinted canvas with moderated gold accents.",
  },
  "charcoal-amber": {
    id: "charcoal-amber",
    route: "/v2",
    name: "Warm Stone & Amber",
    label: "v2",
    swatches: ["#F3EFE8", "#C58A3A", "#2C2621"],
    summary: "Warm stone neutrals with soft amber highlights.",
  },
  "cream-burgundy": {
    id: "cream-burgundy",
    route: "/v3",
    name: "Cream & Soft Rosewood",
    label: "v3",
    swatches: ["#F7F1E8", "#A9787C", "#2A1C18"],
    summary: "Airy cream canvas with softened rosewood accents.",
  },
};

export const ROUTE_TO_THEME: Record<string, ThemeId> = {
  v1: "navy-gold",
  v2: "charcoal-amber",
  v3: "cream-burgundy",
};

export function isThemeId(value: string): value is ThemeId {
  return THEME_IDS.includes(value as ThemeId);
}
