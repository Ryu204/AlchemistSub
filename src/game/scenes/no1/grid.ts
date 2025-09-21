import { GameObjects, Scene } from "phaser";
import { V2 } from "../../../core/types";
import { Utils } from "../../../core/utils";
import { GAME_CONFIG } from "../../common/config";
import { Cell } from "./cell";

type CellObject = GameObjects.GameObject & V2;
const MAX_CELLS = GAME_CONFIG.SCENE_1.GRID.x * GAME_CONFIG.SCENE_1.GRID.y;

class GridContainer extends GameObjects.Container {
  private cells: CellObject[] = [];
  private indexOf = new WeakMap<CellObject, number>();

  constructor(scene: Scene, private dimension: V2, private cellSize: V2) {
    super(scene);
    scene.add.existing(this);
  }

  public getCells(): ReadonlyArray<Readonly<CellObject>> {
    return this.cells;
  }

  protected get cellCount(): number {
    return this.cells.length;
  }

  protected addCell(cell: CellObject) {
    Utils.assert(cell.scene === this.scene, "Cell was not added to scene");
    if (this.cells.length >= MAX_CELLS) {
      alert("Max cell amount reached! Remove some first.");
      return;
    }
    this.add(cell);
    this.cells.push(cell);
    const index = this.cells.length - 1;
    this.indexOf.set(cell, index);
    this.getPosition(index, cell);
  }

  public removeCell(cell: CellObject) {
    const index = this.getCellIndex(cell);
    this.cells.splice(index, 1);
    this.remove(cell);
    cell.destroy();
    for (let id = index; id < this.cells.length; ++id) {
      this.indexOf.set(this.cells[id], id);
    }
  }

  public updateCellPositions(fromIndex: number = 0) {
    for (let id = fromIndex; id < this.cells.length; ++id) {
      const cell = this.cells[id];
      this.getPosition(id, cell);
    }
  }

  protected getCellIndex(cell: CellObject) {
    Utils.assert(this.indexOf.has(cell), "Not belong to this grid");
    return this.indexOf.get(cell)!;
  }

  private getPosition(index: number, out?: V2): V2 {
    if (!out) out = { x: 0, y: 0 };
    const row = Math.floor(index / this.dimension.x);
    const col = index % this.dimension.y;
    out.x = (col - this.dimension.x / 2) * this.cellSize.x;
    out.y = (row - this.dimension.y / 2) * this.cellSize.y;
    return out;
  }
}

export class GameGrid extends GridContainer {
  private nextCellValue = 0;

  constructor(scene: Scene) {
    const r = GAME_CONFIG.SCENE_1.CELL.RADIUS;
    const pad = GAME_CONFIG.SCENE_1.CELL.PADDING_RATIO;
    const size = r * (2 + 2 * pad);
    const cellSize = { x: size, y: size };
    super(scene, GAME_CONFIG.SCENE_1.GRID, cellSize);
  }

  public addNextCell() {
    const cell = new Cell(this.scene, this.nextCellValue.toString());
    ++this.nextCellValue;
    this.addCell(cell);
  }
}
