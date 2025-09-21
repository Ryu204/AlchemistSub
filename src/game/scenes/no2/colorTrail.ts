import { BlendModes, GameObjects, Scene } from "phaser";
import { assets } from "../../../assets";

export class ColoredTrail extends GameObjects.GameObject {
  private particles: GameObjects.Particles.ParticleEmitter;

  constructor(scene: Scene, color: string, public x: number, public y: number) {
    super(scene, "ColoredTrail");
    scene.add.existing(this);
    this.particles = scene.add.particles(0, 0, assets.particles.flares.path, {
      scale: { values: [0.16, 0.16, 0.12, 0.03], interpolation: "catmull" },
      frame: color,
      rotate: { min: 0, max: 360 },
      lifespan: 5000,
      frequency: 2,
      blendMode: BlendModes.ADD,
    });
    this.particles.follow = this;
  }

  public stop() {
    this.particles.stop();
  }

  public override destroy(fromScene?: boolean | undefined): void {
    this.particles.destroy();
    super.destroy(fromScene);
  }
}
