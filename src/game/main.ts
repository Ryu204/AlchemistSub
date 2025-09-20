import { SceneNo1 } from "./scenes/no1/sceneNo1";
import { AUTO, Game, Scale, Types } from "phaser";

// Find out more information about the Game Config at:
// https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config: Types.Core.GameConfig = {
  type: AUTO,
  parent: "game-container",
  backgroundColor: "#989898",
  scale: {
    width: 1200,
    height: 800,
    mode: Scale.ENVELOP,
    autoCenter: Scale.CENTER_BOTH,
  },
  scene: [SceneNo1],
};

const StartGame = (parent: string) => {
  new Game({ ...config, parent });
};

export default StartGame;
