import { GameObjects, Scene } from "phaser";
import { GAME_CONFIG } from "../../common/config";
import { Utils } from "../../../core/utils";

export class TextHolder extends GameObjects.Graphics {
  private text: GameObjects.Text;

  constructor(scene: Scene, text: string, x?: number, y?: number) {
    super(scene, {
      x,
      y,
      fillStyle: { color: GAME_CONFIG.SCENE_1.CELL.COLOR },
      lineStyle: {
        color: GAME_CONFIG.SCENE_1.CELL.OUTLINE.COLOR,
        width: GAME_CONFIG.SCENE_1.CELL.OUTLINE.THICKNESS,
      },
    });
    scene.add.existing(this);
    this.text = scene.add.text(
      this.x,
      this.y,
      text,
      GAME_CONFIG.SCENE_1.CELL.TEXT_STYLE
    );
    Utils.center(this.text);
    this.initGraphics();
  }

  public override setPosition(
    x?: number | undefined,
    y?: number | undefined,
    z?: number | undefined,
    w?: number | undefined
  ): this {
    this.text?.setPosition(x, y, z, w);
    return super.setPosition(x, y, z, w);
  }

  private initGraphics() {
    this.beginPath();
    this.fillCircle(0, 0, GAME_CONFIG.SCENE_1.CELL.RADIUS);
    this.strokePath();
    this.closePath();
  }
}
