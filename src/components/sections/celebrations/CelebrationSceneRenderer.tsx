"use client";

import type { CelebrationChapter } from "./types";
import { SceneEngagement } from "./scenes/SceneEngagement";
import { SceneGoldenHues } from "./scenes/SceneGoldenHues";
import { SceneAfterDark } from "./scenes/SceneAfterDark";
import { SceneBaraat } from "./scenes/SceneBaraat";
import { SceneJaiMala } from "./scenes/SceneJaiMala";
import { ScenePheras } from "./scenes/ScenePheras";

export function CelebrationSceneRenderer({
  chapter,
}: {
  chapter: CelebrationChapter;
}) {
  switch (chapter.meta.id) {
    case "engagement":
      return <SceneEngagement chapter={chapter} />;
    case "golden-hues":
      return <SceneGoldenHues chapter={chapter} />;
    case "after-dark":
      return <SceneAfterDark chapter={chapter} />;
    case "baraat":
      return <SceneBaraat chapter={chapter} />;
    case "jaimala":
      return <SceneJaiMala chapter={chapter} />;
    case "pheras":
      return <ScenePheras chapter={chapter} />;
  }
}
