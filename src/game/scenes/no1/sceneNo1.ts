import { Scene } from "phaser";
import { Button } from "../../common/button";
import { Anchor } from "../../common/anchor";
import { GameGrid } from "./grid";
import { Cell } from "./cell";
import { GAME_CONFIG } from "../../common/config";

export class SceneNo1 extends Scene {
  constructor() {
    super(GAME_CONFIG.SCENE_1.NAME);
  }

  create() {
    // Create object
    const btnAdd = new Button(this, { text: "Add" });
    const btnRemove = new Button(this, { text: "Remove" });
    const btnNext = new Button(this, { text: "Next" });
    const grid = new GameGrid(this);

    // Add callbacks
    btnAdd.on(Button.Events.ON_CLICK, grid.addNextCell, grid);
    btnRemove.on(Button.Events.ON_CLICK, () => {
      const selectedCells = grid
        .getCells()
        .map((elem, id) =>
          (elem as Cell).isSelected ? [elem as Cell, id] : null
        )
        .filter(Boolean) as [Cell, number][];
      selectedCells.forEach(([elem]) => elem && grid.removeCell(elem));
      grid.updateCellPositions(selectedCells[0]?.[1]);
    });
    btnNext.on(Button.Events.ON_CLICK, () =>
      this.scene.start(GAME_CONFIG.SCENE_2.NAME)
    );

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
