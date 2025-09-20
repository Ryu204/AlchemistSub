import { GameObjects, Input, Scene } from "phaser";
import { V2 } from "../../core/types";
import { CONSTANT, EVENT_PREFIX } from "../../core/constants";
import { Utils } from "../../core/utils";

type ButtonTintConfig = {
  default: number;
  hover: number;
  selected: number;
  // TODO: may add disabled state
};
export type ButtonConfig = {
  size?: V2;
  texture?: string;
  text?: string;
  tint?: ButtonTintConfig;
};
const Events = {
  ON_CLICK: `${EVENT_PREFIX}-button-on-click`,
} as const;
enum State {
  Default,
  Hover,
}

export class Button extends GameObjects.Container {
  public static Events = Events;

  private text: GameObjects.Text;
  private image: GameObjects.Image | GameObjects.Rectangle;
  private tint: ButtonTintConfig;
  private btnState = State.Default;

  constructor(scene: Scene, config?: ButtonConfig, x?: number, y?: number) {
    super(scene, x, y);
    this.text = scene.add.text(
      0,
      0,
      config?.text ?? "Button",
      CONSTANT.DEFAULT.BUTTON.TEXT_STYLE
    );
    Utils.center(this.text);
    this.image = config?.texture
      ? scene.add.image(0, 0, config?.texture)
      : scene.add.rectangle(
          0,
          0,
          config?.size?.x ?? CONSTANT.DEFAULT.BUTTON.W,
          config?.size?.y ?? CONSTANT.DEFAULT.BUTTON.H,
          CONSTANT.DEFAULT.BUTTON.COLOR
        );
    this.image.setInteractive();
    this.add([this.image, this.text]);
    scene.add.existing(this);

    this.tint = config?.tint ?? CONSTANT.DEFAULT.BUTTON.TINT;
    this.setUpListeners();
  }

  public override destroy(fromScene?: boolean | undefined): void {
    this.image.destroy();
    this.text.destroy();
    super.destroy(fromScene);
  }

  public setText(string?: string) {
    this.text.setText(string ?? "Button");
    Utils.center(this.text);
  }

  private setUpListeners() {
    this.image.on(Input.Events.GAMEOBJECT_POINTER_OVER, this.onPtrOver, this);
    this.image.on(Input.Events.GAMEOBJECT_POINTER_OUT, this.onPtrOut, this);
    this.image.on(Input.Events.GAMEOBJECT_POINTER_DOWN, this.onPtrDown, this);
  }

  private onPtrOver() {
    if (this.image instanceof GameObjects.Rectangle) {
      this.image.setFillStyle(this.tint.hover);
    }
    this.btnState = State.Hover;
  }

  private onPtrOut() {
    if (this.image instanceof GameObjects.Rectangle) {
      this.image.setFillStyle(this.tint.default);
    }
    this.btnState = State.Default;
  }

  private onPtrDown() {
    if (this.image instanceof GameObjects.Rectangle) {
      this.image.setFillStyle(this.tint.selected);
      this.scene.time.delayedCall(
        CONSTANT.DEFAULT.BUTTON.SELECTED_TINT_DURATION * 1000,
        () =>
          (this.image as GameObjects.Rectangle).setFillStyle(
            this.btnState === State.Default
              ? this.tint.default
              : this.tint.hover
          )
      );
    }
    this.emit(Events.ON_CLICK);
  }
}
