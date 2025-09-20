export class Utils {
  public static center(t: { setOrigin(x: number, y: number): void }) {
    t.setOrigin(0.5, 0.5);
  }

  public static assert(cond: boolean, message?: string): asserts cond {
    if (cond !== true) {
      throw new Error(`Assertion error: ${message ?? "Unknown"}`);
    }
  }
}
