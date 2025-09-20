import { GameObjects, Scale } from "phaser";
import { V2 } from "../../core/types";
import { Utils } from "../../core/utils";

type AlignValue = {
  /** The anchor point position over screen size */
  percent: number;
  /** Offset from the anchor point */
  offset?: number;
};
type Target = GameObjects.GameObject & V2;

/** @description Aligns a game object in a specific position on the screen */
export class Anchor {
  public isEnabled = true;
  private target: Target | null;

  private static instances = new WeakMap<Target, Anchor>();

  constructor(
    target: Target,
    private scale: Scale.ScaleManager,
    private horizontal?: AlignValue,
    private vertical?: AlignValue
  ) {
    this.target = target;
    Utils.assert(
      !Anchor.instances.has(target),
      "Multiple anchors on same target"
    );
    Anchor.instances.set(target, this);
    this.addListeners();
    this.onScreenResized();
  }

  public stop() {
    Utils.assert(this.target !== null, "Stopped anchor");
    this.scale.off(Scale.Events.RESIZE, this.onScreenResized, this);
    Anchor.instances.delete(this.target);
    this.target = null;
  }

  public static stop(target: Target) {
    const ac = this.instances.get(target);
    ac && ac.stop();
  }

  private addListeners() {
    this.scale.on(Scale.Events.RESIZE, this.onScreenResized, this);
    this.target?.once(
      GameObjects.Events.DESTROY,
      () => this.target && this.stop()
    );
  }

  private onScreenResized() {
    if (!this.isEnabled) return;
    Utils.assert(this.target !== null);
    const view = this.target.scene.scale.getViewPort();
    if (this.horizontal) {
      this.target.x =
        view.x +
        (view.width * this.horizontal.percent) / 100 +
        (this.horizontal.offset ?? 0);
    }
    if (this.vertical) {
      this.target.y =
        view.y +
        (view.height * this.vertical.percent) / 100 +
        (this.vertical.offset ?? 0);
    }
  }
}
