import { Math as math } from "phaser";
import { Utils } from "../../../core/utils";
import { ColoredTrail } from "./colorTrail";

type Config = {
  centerX: number;
  centerY: number;
  radius: number;
  startAngle: number;
  endAngle: number;
};

export class ArcColorTrail extends ColoredTrail {
  private _config?: Config;

  public config(cfg: Config) {
    this._config = cfg;
    this.progress = 0;
  }

  /** @param [val] A number between 0 and 1 */
  set progress(val: number) {
    Utils.assert(this._config !== undefined);
    const angle = math.Linear(
      this._config.startAngle,
      this._config.endAngle,
      val
    );
    this.x = this._config.centerX + this._config.radius * Math.cos(angle);
    this.y = this._config.centerY + this._config.radius * Math.sin(angle);
  }
}
