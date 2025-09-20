import { Scene } from "phaser";
import { Button } from "../common/button";
import { Anchor } from "../common/anchor";

export class GridScene extends Scene {
  constructor() {
    super("Game");
  }

  create() {
    const button = new Button(this, undefined, 100, 100);
    new Anchor(button, this.scale, { percent: 30 }, { percent: 40 });
  }
}
