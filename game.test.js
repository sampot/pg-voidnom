import { describe, expect, it } from "vitest";
import { canEat, VoidGame } from "./game.js";

describe("voidnom", () => {
  it("only eats clearly smaller circles", () => {
    expect(canEat(20, 14)).toBe(true);
    expect(canEat(20, 19)).toBe(false);
  });

  it("grows and scores after eating", () => {
    const game = new VoidGame();
    game.start();
    const before = game.player.r;
    game.items = [{ x: game.player.x, y: game.player.y, r: 5, color: "#fff", vx: 0, vy: 0 }];
    game.step(1, {});
    expect(game.player.r).toBeGreaterThan(before);
    expect(game.score).toBeGreaterThan(0);
  });

  it("loses when touching a larger circle", () => {
    const game = new VoidGame();
    game.start();
    game.items = [{ x: game.player.x, y: game.player.y, r: 40, color: "#fff", vx: 0, vy: 0 }];
    game.step(1, {});
    expect(game.running).toBe(false);
  });
});
