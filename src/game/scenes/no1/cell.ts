import { Input, Scene } from "phaser";
import { TextHolder } from "./textHolder";
import { GAME_CONFIG } from "../../common/config";

export class Cell extends TextHolder {
  private _isSelected = false;

  constructor(scene: Scene, text: string, x?: number, y?: number) {
    super(scene, text, x, y);
    this.shape.setInteractive();
    this.shape.on(Input.Events.GAMEOBJECT_POINTER_DOWN, this.onPtrDown, this);
  }

  public get isSelected(): boolean {
    return this._isSelected;
  }

  private onPtrDown() {
    if (this._isSelected) {
      this._isSelected = false;
      this.setFillColor(GAME_CONFIG.SCENE_1.CELL.DEFAULT_COLOR);
    } else {
      this._isSelected = true;
      this.setFillColor(GAME_CONFIG.SCENE_1.CELL.SELECTED_COLOR);
    }
  }
}
