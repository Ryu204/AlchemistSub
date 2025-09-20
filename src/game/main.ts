import { GridScene as MainGame } from "./scenes/grid";
import { AUTO, Game, Scale, Types } from "phaser";

// Find out more information about the Game Config at:
// https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config: Types.Core.GameConfig = {
  type: AUTO,
  parent: "game-container",
  backgroundColor: "#000000",
  scale: {
    width: 1200,
    height: 800,
    mode: Scale.ENVELOP,
    autoCenter: Scale.CENTER_BOTH,
  },
  scene: [MainGame],
};

const StartGame = (parent: string) => {
  new Game({ ...config, parent });
};

export default StartGame;
