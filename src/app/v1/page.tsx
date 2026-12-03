import { LandingPage } from "@/components/LandingPage";
import { THEME_FONTS } from "@/lib/fonts";
import { THEMES } from "@/lib/themes";

export const metadata = {
  title: `${THEMES["navy-gold"].name} · Splendidseller`,
  description: `${THEMES["navy-gold"].summary} Typography: Figtree. Minimal airy layout.`,
};

export default function V1Page() {
  return (
    <LandingPage themeId="navy-gold" fontId={THEME_FONTS["navy-gold"]} />
  );
}
