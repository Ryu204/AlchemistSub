import { Loader, Scene } from "phaser";
import particles from "./particles";

export const assets = { particles };

export function loadAssets(scene: Scene) {
  let resolved: Function | null;
  const result = new Promise<void>((res) => (resolved = res));
  scene.load.on(Loader.Events.COMPLETE, resolved!);

  scene.load.atlas(
    particles.flares.path,
    particles.flares.path,
    particles.flares.config
  );

  return result;
}
