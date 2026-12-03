import { LandingPage } from "@/components/LandingPage";
import { THEME_FONTS } from "@/lib/fonts";
import { THEMES } from "@/lib/themes";

export const metadata = {
  title: `${THEMES["charcoal-amber"].name} · Splendidseller`,
  description: `${THEMES["charcoal-amber"].summary} Typography: Fraunces + Sora.`,
};

export default function V2Page() {
  return (
    <LandingPage
      themeId="charcoal-amber"
      fontId={THEME_FONTS["charcoal-amber"]}
    />
  );
}
