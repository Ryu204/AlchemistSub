import { Scene } from "phaser";
import { Button } from "../../common/button";
import { Anchor } from "../../common/anchor";
import { GameGrid } from "./grid";

export class SceneNo1 extends Scene {
  constructor() {
    super("Game");
  }

  create() {
    // Create object
    const btnAdd = new Button(this, { text: "Add" });
    const btnRemove = new Button(this, { text: "Remove" });
    const btnNext = new Button(this, { text: "Next" });
    const grid = new GameGrid(this);

    // Add callbacks
    btnAdd.on(Button.Events.ON_CLICK, grid.addNextCell, grid);

    // Visuals
    new Anchor(
      btnAdd,
      this.scale,
      { percent: 0, offset: 100 },
      { percent: 50, offset: -50 }
    );
    new Anchor(
      btnRemove,
      this.scale,
      { percent: 0, offset: 100 },
      { percent: 50 }
    );
    new Anchor(
      btnNext,
      this.scale,
      { percent: 0, offset: 100 },
      { percent: 50, offset: 50 }
    );
    new Anchor(grid, this.scale, { percent: 50 }, { percent: 50 });
  }
}
