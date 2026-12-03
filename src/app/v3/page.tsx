import { LandingPage } from "@/components/LandingPage";
import { THEME_FONTS } from "@/lib/fonts";
import { THEMES } from "@/lib/themes";

export const metadata = {
  title: `${THEMES["cream-burgundy"].name} · Splendidseller`,
  description: `${THEMES["cream-burgundy"].summary} Typography: Cormorant + Libre Baskerville.`,
};

export default function V3Page() {
  return (
    <LandingPage
      themeId="cream-burgundy"
      fontId={THEME_FONTS["cream-burgundy"]}
    />
  );
}
