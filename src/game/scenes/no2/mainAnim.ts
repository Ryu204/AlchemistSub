import { GameObjects, Math as math, Scene } from "phaser";
import { Anchor } from "../../common/anchor";
import { GAME_CONFIG } from "../../common/config";
import { ArcColorTrail } from "./arcColorTrail";
import { V2 } from "../../../core/types";
const { SMALL_CIRCLE, CIRCLE, DURATIONS } = GAME_CONFIG.SCENE_2;

export class MainAnim extends GameObjects.GameObject {
  constructor(scene: Scene) {
    super(scene, "MainAnim");
    scene.add.existing(this);
    // Create objects
    const staticCircle = scene.add.circle(
      0,
      0,
      SMALL_CIRCLE.RADIUS,
      SMALL_CIRCLE.COLOR
    );
    new Anchor(staticCircle, scene.scale, { percent: 50 }, { percent: 50 });
    const circle = scene.add
      .circle(0, 0, 1)
      .setStrokeStyle(math.EPSILON, CIRCLE.COLOR);
    new Anchor(circle, scene.scale, { percent: 50 }, { percent: 50 });
    const trails = Array.from({ length: 3 }, (_v, id) => {
      const res = new ArcColorTrail(
        scene,
        id === 0 ? "blue" : id === 1 ? "red" : "green",
        500,
        300
      );
      configArcColorTrail(res, id, staticCircle);
      return res;
    });
    // Animate
    scene.tweens.add({
      targets: trails,
      duration: DURATIONS.N1_FLARE_ARRIVE,
      props: { progress: { from: 0, to: 1 } },
      onComplete(_tween, targets: ArcColorTrail[]) {
        for (const e of targets) {
          e.stop();
        }
      },
    });
    scene.tweens.chain({
      targets: circle,
      tweens: [
        {
          radius: CIRCLE.FINAL_RADIUS,
          lineWidth: CIRCLE.FINAL_THICKNESS,
          duration: DURATIONS.N2_CIRCLE_SCALED,
          delay: DURATIONS.N1_FLARE_ARRIVE,
          ease: "Quart",
        },
        {
          alpha: 0,
          duration: DURATIONS.N3_CIRCLE_FADED,
          ease: "Quad",
        },
      ],
    });
  }
}

function configArcColorTrail(trail: ArcColorTrail, index: number, origin: V2) {
  const s3 = Math.sqrt(3);
  const p = Math.PI;
  const rad = (CIRCLE.FINAL_RADIUS * s3) / 2;
  const center =
    index % 3 === 0
      ? { x: origin.x, y: origin.y + rad / 2 }
      : index % 3 === 1
      ? { x: origin.x + (rad * s3) / 4, y: origin.y - rad / 4 }
      : { x: origin.x - (rad * s3) / 4, y: origin.y - rad / 4 };
  const startAngle = index % 3 === 0 ? p : index % 3 === 1 ? p / 3 : -p / 3;
  const endAngle =
    index % 3 === 0 ? 2 * p : index % 3 === 1 ? (p / 3) * 4 : (p * 2) / 3;
  trail.config({
    radius: rad,
    centerX: center.x,
    centerY: center.y,
    startAngle,
    endAngle,
  });
}
