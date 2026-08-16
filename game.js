export const WIDTH = 480;
export const HEIGHT = 320;
export function canEat(playerRadius, itemRadius) {
  return itemRadius <= playerRadius * 0.78;
}
const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

export class VoidGame {
  constructor(random = Math.random) {
    this.random = random;
    this.player = { x: WIDTH / 2, y: HEIGHT / 2, r: 13 };
    this.items = [];
    this.time = 40;
    this.score = 0;
    this.running = false;
    this.message = "按開始吞噬星塵";
    this.spawnTimer = 0;
  }

  start() {
    this.player = { x: WIDTH / 2, y: HEIGHT / 2, r: 13 };
    this.items = [];
    this.time = 40;
    this.score = 0;
    this.running = true;
    this.spawnTimer = 0;
    this.message = "吃小的，避開大的";
    for (let i = 0; i < 18; i += 1) this.spawnItem();
  }

  spawnItem() {
    const r = 4 + this.random() * 26;
    this.items.push({
      x: r + this.random() * (WIDTH - r * 2),
      y: r + this.random() * (HEIGHT - r * 2),
      r, vx: (this.random() - 0.5) * 0.7, vy: (this.random() - 0.5) * 0.7,
      color: "hsl(" + Math.floor(this.random() * 360) + " 75% 65%)",
    });
  }

  step(dt = 1, input = {}) {
    if (!this.running) return;
    const p = this.player;
    const dx = Number(Boolean(input.right)) - Number(Boolean(input.left));
    const dy = Number(Boolean(input.down)) - Number(Boolean(input.up));
    const length = Math.hypot(dx, dy) || 1;
    const speed = Math.max(1.5, 3.2 - p.r * 0.025);
    p.x = Math.max(p.r, Math.min(WIDTH - p.r, p.x + dx / length * speed * dt));
    p.y = Math.max(p.r, Math.min(HEIGHT - p.r, p.y + dy / length * speed * dt));

    for (const item of this.items) {
      item.x += item.vx * dt;
      item.y += item.vy * dt;
      if (item.x < item.r || item.x > WIDTH - item.r) item.vx *= -1;
      if (item.y < item.r || item.y > HEIGHT - item.r) item.vy *= -1;
      if (distance(p, item) < p.r + item.r) {
        if (canEat(p.r, item.r)) {
          p.r = Math.sqrt(p.r * p.r + item.r * item.r * 0.35);
          this.score += Math.round(item.r * 3);
          item.dead = true;
        } else if (item.r > p.r * 1.1) {
          this.running = false;
          this.message = "被更大的天體吞噬了";
        }
      }
    }
    this.items = this.items.filter((item) => !item.dead);
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0 && this.items.length < 24) { this.spawnItem(); this.spawnTimer = 35; }
    this.time -= dt / 60;
    if (this.time <= 0) { this.time = 0; this.running = false; this.message = "時間到！"; }
  }
}
