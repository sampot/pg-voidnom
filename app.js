import { VoidGame, canEat, WIDTH, HEIGHT } from "./game.js";

const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const status = document.querySelector("#status");
const stats = document.querySelector("#stats");
const game = new VoidGame();
const input = {};
const keyMap = { ArrowUp: "up", w: "up", ArrowDown: "down", s: "down", ArrowLeft: "left", a: "left", ArrowRight: "right", d: "right" };
addEventListener("keydown", (event) => { const key = keyMap[event.key]; if (key) { input[key] = true; event.preventDefault(); } });
addEventListener("keyup", (event) => { const key = keyMap[event.key]; if (key) input[key] = false; });
document.querySelector("#start").addEventListener("click", () => game.start());
for (const button of document.querySelectorAll("[data-key]")) {
  const key = button.dataset.key;
  button.addEventListener("pointerdown", (event) => { input[key] = true; button.setPointerCapture(event.pointerId); });
  button.addEventListener("pointerup", () => { input[key] = false; });
  button.addEventListener("pointercancel", () => { input[key] = false; });
}

function draw() {
  ctx.fillStyle = "#070617"; ctx.fillRect(0, 0, WIDTH, HEIGHT);
  for (let i = 0; i < 80; i += 1) { ctx.fillStyle = i % 7 ? "#ffffff22" : "#aa8cff55"; ctx.fillRect((i * 89) % WIDTH, (i * 151) % HEIGHT, 1 + i % 2, 1 + i % 2); }
  const ordered = [...game.items].sort((a, b) => b.r - a.r);
  for (const item of ordered) {
    ctx.globalAlpha = canEat(game.player.r, item.r) ? 1 : .62;
    ctx.fillStyle = item.color; ctx.beginPath(); ctx.arc(item.x, item.y, item.r, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;
  }
  const p = game.player;
  const halo = ctx.createRadialGradient(p.x, p.y, p.r * .15, p.x, p.y, p.r * 1.5);
  halo.addColorStop(0, "#000"); halo.addColorStop(.65, "#030208"); halo.addColorStop(.72, "#ae72ff"); halo.addColorStop(1, "#6e4cff00");
  ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#e0b7ff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.stroke();
  stats.textContent = `半徑 ${Math.round(p.r)} · ${Math.ceil(game.time)} 秒 · ${game.score} 分`;
  status.textContent = game.message;
}
let previous = performance.now();
function frame(now) { const dt = Math.min(2, (now - previous) / 16.667); previous = now; game.step(dt, input); draw(); requestAnimationFrame(frame); }
draw(); requestAnimationFrame(frame);
