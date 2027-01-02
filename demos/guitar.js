/* The keyboard, the scale button and the wave drawing. The sound is in guitar-worklet.js. */

const KEYS = "q2we4r5ty7u8i9op-[=zxdcfvgbnjmk,.;/' ";   // the 37 keys from the assignment, low to high
const BLACK = [1, 4, 6, 9, 11];                          // half steps above A that are black keys
const piano = document.querySelector(".piano");
const canvas = document.querySelector(".guitar canvas");
const status = document.querySelector(".guitar .count");
const buttons = [];
let audio = null, node = null;

const whites = [...KEYS].filter((k, i) => !BLACK.includes(i % 12)).length;
let seen = 0;
[...KEYS].forEach((k, i) => {
  const b = document.createElement("button");
  const black = BLACK.includes(i % 12);
  b.type = "button";
  b.tabIndex = i === 0 ? 0 : -1;
  b.className = black ? "b" : "w";
  b.textContent = k === " " ? "␣" : k;
  b.setAttribute("aria-label", "Note " + (i + 1) + ", key " + (k === " " ? "space" : k));
  if (black) b.style.left = `calc(${(seen / whites) * 100}% - 1.45%)`; else seen++;
  b.addEventListener("pointerdown", () => play(i));
  piano.append(b);
  buttons.push(b);
});

async function wake() {
  if (!audio) {
    audio = new AudioContext({ sampleRate: 44100 });
    await audio.audioWorklet.addModule("guitar-worklet.js");
    node = new AudioWorkletNode(audio, "guitar", { outputChannelCount: [1] });
    node.port.onmessage = e => drawWave(e.data);
    node.connect(audio.destination);
  }
  if (audio.state === "suspended") await audio.resume();
}

async function play(i) {
  try { await wake(); } catch (e) { status.textContent = "This browser can't play the sound. Try the newest Chrome, Safari or Firefox."; return; }
  if (!node) return;
  node.port.postMessage(i);
  buttons[i].classList.add("on");
  setTimeout(() => buttons[i].classList.remove("on"), 160);
}

function drawWave(wave) {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(canvas.clientWidth * ratio), h = Math.round(canvas.clientHeight * ratio);
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--green");
  ctx.lineWidth = 1.5 * ratio;
  ctx.beginPath();
  wave.forEach((s, n) => ctx.lineTo((n / (wave.length - 1)) * w, h / 2 - Math.max(-1, Math.min(1, s * 1.4)) * h * .47));
  ctx.stroke();
}

addEventListener("keydown", e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  if (e.key === "Tab" || e.key === "Enter") return;
  const i = KEYS.indexOf(e.key.toLowerCase());
  if (e.key.length !== 1 || i === -1) return;
  const onControl = document.activeElement && document.activeElement.matches("a, .btn, .menu");
  if (e.key === " " && (onControl || !audio)) return;     // leave space alone until someone is playing
  e.preventDefault();
  play(i);
});

document.querySelector("[data-scale]").addEventListener("click", async () => {
  const scale = [3, 5, 7, 8, 10, 12, 14, 15];              // C major
  for (const i of scale) { await play(i); await new Promise(r => setTimeout(r, 260)); }
});

/* Before anyone plays: one low string, drawn from the same math. */
(function still() {
  const n = 401, buf = Array.from({ length: n }, () => Math.random() - .5), wave = [];
  for (let t = 0; t < n * 30; t++) { const s = ((buf[0] + buf[1]) / 2) * .999; buf.push(s); const x = buf.shift(); if (t >= n * 27.4) wave.push(x * 2.2); }
  drawWave(Float32Array.from(wave.slice(0, 1024)));
  addEventListener("resize", () => { if (!audio) drawWave(Float32Array.from(wave.slice(0, 1024))); });
})();
