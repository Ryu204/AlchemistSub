import { Scene } from "phaser";
import { MainAnim } from "./mainAnim";
import { GAME_CONFIG } from "../../common/config";

export class SceneNo2 extends Scene {
  constructor() {
    super(GAME_CONFIG.SCENE_2.NAME);
  }

  create() {
    const anim = new MainAnim(this);
  }
}
