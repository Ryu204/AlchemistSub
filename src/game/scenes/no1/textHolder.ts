import { GameObjects, Scene } from "phaser";
import { GAME_CONFIG } from "../../common/config";
import { Utils } from "../../../core/utils";

const CELL = GAME_CONFIG.SCENE_1.CELL;

export class TextHolder extends GameObjects.Container {
  protected shape: GameObjects.Shape;

  constructor(scene: Scene, text: string, x?: number, y?: number) {
    const shape = scene.add.circle(0, 0, CELL.RADIUS, CELL.DEFAULT_COLOR);
    shape.setStrokeStyle(CELL.OUTLINE.THICKNESS, CELL.OUTLINE.COLOR);
    const objText = scene.add.text(0, 0, text, CELL.TEXT_STYLE);
    Utils.center(objText);
    super(scene, x, y, [shape, objText]);
    scene.add.existing(this);
    this.shape = shape;
  }

  public setFillColor(color?: number) {
    if (color !== undefined) this.shape.setFillStyle(color);
  }

  protected get radius(): number {
    return GAME_CONFIG.SCENE_1.CELL.RADIUS;
  }
}
