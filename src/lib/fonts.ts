import type { ThemeId } from "@/lib/themes";

export const FONT_IDS = ["figtree", "fraunces", "cormorant"] as const;

export type FontId = (typeof FONT_IDS)[number];

export type FontPairing = {
  id: FontId;
  label: string;
  display: string;
  body: string;
  note: string;
};

/** One fixed pairing per variant URL — client compares by visiting /v1 /v2 /v3. */
export const FONT_PAIRINGS: Record<FontId, FontPairing> = {
  figtree: {
    id: "figtree",
    label: "Light Sans",
    display: "Figtree",
    body: "light weights",
    note: "Soft modern grotesque for effortless reading",
  },
  fraunces: {
    id: "fraunces",
    label: "Serif + Sans",
    display: "Fraunces",
    body: "Sora",
    note: "Soft editorial serif with geometric modern sans",
  },
  cormorant: {
    id: "cormorant",
    label: "Serif + Serif",
    display: "Cormorant",
    body: "Libre Baskerville",
    note: "Delicate display serif with classic text serif",
  },
};

export const THEME_FONTS: Record<ThemeId, FontId> = {
  "navy-gold": "figtree",
  "charcoal-amber": "fraunces",
  "cream-burgundy": "cormorant",
};
