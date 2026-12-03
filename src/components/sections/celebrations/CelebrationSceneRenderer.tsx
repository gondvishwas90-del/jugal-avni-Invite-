"use client";

import type { CelebrationChapter } from "./types";
import { SceneEngagement } from "./scenes/SceneEngagement";
import { SceneCarnival } from "./scenes/SceneCarnival";
import { SceneSangeet } from "./scenes/SceneSangeet";
import { SceneWedding } from "./scenes/SceneWedding";
import { SceneMehendi } from "./scenes/SceneMehendi";
import { SceneHaldi } from "./scenes/SceneHaldi";
import { SceneCocktail } from "./scenes/SceneCocktail";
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
    case "carnival":
      return <SceneCarnival chapter={chapter} />;
    case "sangeet":
      return <SceneSangeet chapter={chapter} />;
    case "wedding":
      return <SceneWedding chapter={chapter} />;
    case "mehendi":
      return <SceneMehendi chapter={chapter} />;
    case "haldi":
      return <SceneHaldi chapter={chapter} />;
    case "cocktail":
      return <SceneCocktail chapter={chapter} />;
    case "baraat":
      return <SceneBaraat chapter={chapter} />;
    case "jaimala":
      return <SceneJaiMala chapter={chapter} />;
    case "pheras":
      return <ScenePheras chapter={chapter} />;
  }
}
