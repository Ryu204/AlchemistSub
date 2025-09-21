import { Scene } from "phaser";
import { loadAssets } from "../../../assets";
import { GAME_CONFIG } from "../../common/config";

export class BootScene extends Scene {
  preload() {
    loadAssets(this).then(() => this.scene.start(GAME_CONFIG.SCENE_1.NAME));
  }
}
