export const DEFAULT_TEXT_STYLE = {
  color: "#000000",
  fontSize: "20px",
};

export const CONSTANT = {
  DEFAULT: {
    BUTTON: {
      W: 100,
      H: 30,
      TEXT: "Button",
      COLOR: 0xffffff,
      TEXT_STYLE: DEFAULT_TEXT_STYLE,
      TINT: {
        default: 0xffffff,
        hover: 0xb0b0b0,
        selected: 0x707070,
      },
      SELECTED_TINT_DURATION: 0.15,
    },
  },
} as const;

export const EVENT_PREFIX = "my-game";
