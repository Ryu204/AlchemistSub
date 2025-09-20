export class Utils {
  public static center(t: { setOrigin(x: number, y: number): void }) {
    t.setOrigin(0.5, 0.5);
  }
}
