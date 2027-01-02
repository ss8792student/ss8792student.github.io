/* My Java maze solver, translated to JavaScript so it runs in a browser.
   stepMaze(), freeNeighbors() and MyStack do the same thing as my Java code, step for step.
   The code that builds the maze was starter code from the assignment. */

const SIZE = 47;
const UNVISITED = 0, ON_CURRENT = 1, DEAD_END = 2;

class MyStack {
  constructor(initCap = 10) { this.stack = new Array(initCap).fill(null); this.count = 0; }
  isEmpty() { return this.count === 0; }
  size() { return this.count; }
  peek() { if (this.isEmpty()) throw new Error("empty stack"); return this.stack[this.count - 1]; }
  pop() {
    if (this.isEmpty()) throw new Error("empty stack");
    const loc = this.stack[this.count - 1];
    this.stack[this.count - 1] = null;
    this.count--;
    return loc;
  }
  push(item) {
    if (this.count === this.stack.length) this.doubleCapacity();
    this.stack[this.count] = item;
    this.count++;
  }
  doubleCapacity() {
    const newStack = new Array(this.stack.length * 2).fill(null);
    for (let i = 0; i < this.stack.length; i++) newStack[i] = this.stack[i];
    this.stack = newStack;
  }
}

class MazeModel {
  constructor() {
    this.grid = buildMaze();
    this.stack = new MyStack();
    this.solveDone = false;
    this.steps = 0;
    this.grid[0][0].status = ON_CURRENT;
    this.stack.push(this.grid[0][0]);
  }

  stepMaze() {
    if (this.solveDone) return;
    if (this.stack.isEmpty()) { this.solveDone = true; return; }
    const next = this.stack.peek();
    if (next.row === SIZE - 1 && next.col === SIZE - 1) { this.solveDone = true; return; }
    const neighbor = this.freeNeighbors(next);
    if (neighbor === null) {
      this.stack.pop();
      next.status = DEAD_END;
    } else {
      neighbor.status = ON_CURRENT;
      this.stack.push(neighbor);
    }
    this.steps++;
  }

  freeNeighbors(loc) {
    const g = this.grid, r = loc.row, c = loc.col;
    if (r < SIZE - 1 && !loc.bottom && g[r + 1][c].status === UNVISITED) return g[r + 1][c];
    if (c < SIZE - 1 && !loc.right && g[r][c + 1].status === UNVISITED) return g[r][c + 1];
    if (c > 0 && !loc.left && g[r][c - 1].status === UNVISITED) return g[r][c - 1];
    if (r > 0 && !loc.top && g[r - 1][c].status === UNVISITED) return g[r - 1][c];
    return null;
  }
}

/* Joins random neighboring cells until every cell is connected. */
function buildMaze() {
  const grid = [];
  for (let r = 0; r < SIZE; r++) {
    grid.push([]);
    for (let c = 0; c < SIZE; c++) grid[r].push({ row: r, col: c, set: r * SIZE + c, status: UNVISITED, left: true, right: true, top: true, bottom: true });
  }
  let sets = SIZE * SIZE;
  const pick = n => Math.floor(Math.random() * n);
  while (sets > 1) {
    const a = grid[pick(SIZE)][pick(SIZE)];
    const [dr, dc, wall, opposite] = [[0, -1, "left", "right"], [0, 1, "right", "left"], [-1, 0, "top", "bottom"], [1, 0, "bottom", "top"]][pick(4)];
    const b = grid[a.row + dr] && grid[a.row + dr][a.col + dc];
    if (!b || a.set === b.set) continue;
    const from = b.set;
    for (const row of grid) for (const cell of row) if (cell.set === from) cell.set = a.set;
    a[wall] = false;
    b[opposite] = false;
    sets--;
  }
  grid[0][0].left = false;
  grid[SIZE - 1][SIZE - 1].right = false;
  return grid;
}

function draw(canvas, model) {
  const px = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 2));
  if (!px) return;
  if (canvas.width !== px) { canvas.width = px; canvas.height = px; }
  const ctx = canvas.getContext("2d");
  const box = Math.floor((px - 2) / SIZE);
  const off = Math.floor((px - box * SIZE) / 2);
  const line = Math.max(1, Math.round(px / 620));
  const pad = Math.max(1, Math.round(box * .22));
  const css = getComputedStyle(document.documentElement);
  const color = { [ON_CURRENT]: css.getPropertyValue("--blue"), [DEAD_END]: css.getPropertyValue("--yellow") };
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, px, px);
  const g = model.grid;
  for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
    const cell = g[r][c];
    if (cell.status === UNVISITED) continue;
    const x = off + c * box, y = off + r * box, s = box - 2 * pad;
    ctx.fillStyle = color[cell.status];
    ctx.fillRect(x + pad, y + pad, s, s);
    if (r > 0 && !cell.top && g[r - 1][c].status === cell.status) ctx.fillRect(x + pad, y - pad, s, 2 * pad);
    if (c > 0 && !cell.left && g[r][c - 1].status === cell.status) ctx.fillRect(x - pad, y + pad, 2 * pad, s);
  }
  ctx.fillStyle = "#1a1a1a";
  for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) {
    const cell = g[r][c], x = off + c * box, y = off + r * box;
    if (cell.top) ctx.fillRect(x, y, box + line, line);
    if (cell.left) ctx.fillRect(x, y, line, box + line);
    if (r === SIZE - 1 && cell.bottom) ctx.fillRect(x, y + box, box + line, line);
    if (c === SIZE - 1 && cell.right) ctx.fillRect(x + box, y, line, box + line);
  }
}

document.querySelectorAll(".maze").forEach(el => {
  const canvas = el.querySelector("canvas");
  const solve = el.querySelector("[data-solve]");
  const fresh = el.querySelector("[data-new]");
  const count = el.querySelector(".count");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let model = new MazeModel(), running = false;

  function show() {
    draw(canvas, model);
    solve.textContent = running ? "Pause" : model.solveDone ? "Solve another" : "Solve";
    const n = model.steps.toLocaleString("en-US");
    count.textContent = model.steps === 0 ? "" : model.solveDone ? `Solved in ${n} steps` : `${n} steps, ${model.stack.size()} cells on the stack`;
  }
  function tick() {
    if (!running) return;
    for (let i = 0; i < 3 && !model.solveDone; i++) model.stepMaze();
    if (model.solveDone) running = false;
    show();
    if (running) requestAnimationFrame(tick);
  }
  function start() {
    if (still) { while (!model.solveDone) model.stepMaze(); show(); return; }
    running = true;
    requestAnimationFrame(tick);
  }
  solve.addEventListener("click", () => {
    if (running) { running = false; show(); return; }
    if (model.solveDone) model = new MazeModel();
    start();
  });
  fresh.addEventListener("click", () => { running = false; model = new MazeModel(); show(); });
  addEventListener("resize", show);
  show();
  if (el.hasAttribute("data-auto")) start();
});
