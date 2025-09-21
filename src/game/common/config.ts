export const GAME_CONFIG = {
  SCENE_1: {
    CELL: {
      RADIUS: 30,
      DEFAULT_COLOR: 0xffffff,
      SELECTED_COLOR: 0x00dd00,
      OUTLINE: {
        COLOR: 0x000000,
        THICKNESS: 2,
      },
      TEXT_STYLE: {
        color: "#000000",
        fontSize: "25px",
      },
      PADDING_RATIO: 0.2,
    },
    GRID: {
      x: 10,
      y: 10,
    },
  },
} as const;
