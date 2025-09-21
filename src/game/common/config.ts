export const GAME_CONFIG = {
  SCENE_1: {
    NAME: "Scene no1",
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
  SCENE_2: {
    NAME: "Scene no2",
    DURATIONS: {
      N1_FLARE_ARRIVE: 2000,
      N2_CIRCLE_SCALED: 3500,
      N3_CIRCLE_FADED: 500,
    },
    CIRCLE: {
      COLOR: 0xffffff,
      FINAL_THICKNESS: 3,
      FINAL_RADIUS: 200,
    },
    SMALL_CIRCLE: {
      COLOR: 0xffffff,
      RADIUS: 5,
    },
  },
} as const;
