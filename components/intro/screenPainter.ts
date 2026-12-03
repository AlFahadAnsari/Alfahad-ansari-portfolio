import * as THREE from "three";

/**
 * Paints the robot's monitor: a code editor that types itself, then a run of
 * "I build …" slides driven by scroll, then a dark "ready" frame that the HTML
 * hero sits on top of. Drawn to a 2D canvas used as a Three.js texture.
 */

/** What I build, ordered by what clients and hiring teams ask for most. */
export const SLIDES = [
  { word: "Websites.", note: "Next.js · React · Tailwind · headless CMS", art: "browser" },
  { word: "Stores.", note: "Shopify · custom apps · upsells · checkout", art: "store" },
  { word: "ERPs.", note: "Dashboards · approvals · role based access", art: "table" },
  { word: "Automations.", note: "322 hrs saved every month", art: "nodes" },
  { word: "AI agents.", note: "LLMs · RAG · chatbots · Claude API", art: "chat" },
  { word: "Integrations.", note: "Meta · Google Ads · GA4 · Search Console", art: "api" },
  { word: "Cloud infra.", note: "AWS · Vercel · CI/CD · monitoring", art: "cloud" },
] as const;

/** Scroll ranges (0..1 of the intro) for each screen state. */
export const PHASES = { editorEnd: 0.16, slidesEnd: 0.8 } as const;

type Tok = [string, string];

const C = {
  paper: "#f3eee4",
  ink: "#17120a",
  dim: "#9a9284",
  line: "#e2dacb",
  gold: "#a87a2e",
  goldBright: "#d4b27a",
  green: "#3f7d4e",
  blue: "#2f5d8a",
};

const WIDE_CODE: Tok[][] = [
  [["// Hi, I'm Alfahad", C.dim]],
  [["import ", C.gold], ["{ Engineer } ", C.ink], ["from ", C.gold], ['"@alfahad/stack"', C.green], [";", C.ink]],
  [],
  [["const ", C.gold], ["me ", C.ink], ["= ", C.dim], ["new ", C.gold], ["Engineer", C.blue], ["({ base: ", C.ink], ['"Mumbai"', C.green], [" });", C.ink]],
  [["me.", C.ink], ["build", C.blue], ["([", C.ink], ['"websites"', C.green], [", ", C.ink], ['"stores"', C.green], [", ", C.ink], ['"ERPs"', C.green], ["]);", C.ink]],
  [["me.", C.ink], ["automate", C.blue], ["({ saved: ", C.ink], ['"322 hrs / month"', C.green], [" });", C.ink]],
  [["me.", C.ink], ["ship", C.blue], ["({ cloud: ", C.ink], ['"AWS"', C.green], [", care: ", C.ink], ["true", C.gold], [" });", C.ink]],
];

const NARROW_CODE: Tok[][] = [
  [["// Hi, I'm Alfahad", C.dim]],
  [["const ", C.gold], ["me ", C.ink], ["= ", C.dim], ["new ", C.gold], ["Engineer", C.blue], ["();", C.ink]],
  [["me.", C.ink], ["build", C.blue], ["(", C.ink], ['"apps"', C.green], [");", C.ink]],
  [["me.", C.ink], ["automate", C.blue], ["();", C.ink]],
  [["me.", C.ink], ["ship", C.blue], ["(", C.ink], ['"AWS"', C.green], [");", C.ink]],
];

const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

export class ScreenPainter {
  readonly canvas: HTMLCanvasElement;
  readonly texture: THREE.CanvasTexture;
  private ctx: CanvasRenderingContext2D;
  private mono = "ui-monospace, Menlo, monospace";
  private sans = "ui-sans-serif, system-ui, sans-serif";
  private serif = "Georgia, serif";
  private lastKey = "";
  narrow = false;
  typed = 0;

  constructor(width = 2048, height = 836) {
    this.canvas = document.createElement("canvas");
    this.canvas.width = width;
    this.canvas.height = height;
    this.ctx = this.canvas.getContext("2d")!;
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.texture.anisotropy = 4;
    // The screen is the inside of a cylinder, so flip horizontally.
    this.texture.wrapS = THREE.RepeatWrapping;
    this.texture.repeat.x = -1;
    this.texture.offset.x = 1;

    const css = getComputedStyle(document.body);
    const pick = (v: string, fb: string) => (css.getPropertyValue(v).trim() ? `${css.getPropertyValue(v).trim()}, ${fb}` : fb);
    this.mono = pick("--font-geist-mono", this.mono);
    this.sans = pick("--font-geist-sans", this.sans);
    this.serif = pick("--font-instrument-serif", this.serif);
  }

  get code() {
    return this.narrow ? NARROW_CODE : WIDE_CODE;
  }

  get totalChars() {
    return this.code.reduce((n, line) => n + line.reduce((m, [s]) => m + s.length, 0) + 1, 0);
  }

  /** Content column (x, width): the full screen, or a centred band on portrait viewports. */
  private column() {
    const W = this.canvas.width;
    return this.narrow ? { x: W * 0.29, w: W * 0.42 } : { x: 0, w: W };
  }

  /** Returns true when the canvas changed (caller then uploads the texture). */
  paint(progress: number, time: number): boolean {
    let key: string;
    if (progress < PHASES.editorEnd) {
      const total = this.totalChars;
      const cycle = total + 90; // pause at the end before retyping
      this.typed = Math.floor((time * 26) % cycle);
      const caretOn = Math.floor(time * 2.4) % 2 === 0;
      key = `e${this.narrow}${Math.min(this.typed, total)}${caretOn}`;
      if (key === this.lastKey) return false;
      this.drawEditor(Math.min(this.typed, total), caretOn);
    } else if (progress < PHASES.slidesEnd) {
      const span = (PHASES.slidesEnd - PHASES.editorEnd) / SLIDES.length;
      const local = (progress - PHASES.editorEnd) / span;
      const idx = Math.min(SLIDES.length - 1, Math.floor(local));
      const t = Math.round(easeOut((local - idx) * 3) * 40) / 40;
      key = `s${this.narrow}${idx}${t}${Math.floor(time * 3) % 2}`;
      if (key === this.lastKey) return false;
      this.drawSlide(idx, t, time);
    } else {
      key = `f${this.narrow}${Math.floor(time * 2) % 2}`;
      if (key === this.lastKey) return false;
      this.drawFinal(time);
    }
    this.lastKey = key;
    this.texture.needsUpdate = true;
    return true;
  }

  private chrome(title: string) {
    const { ctx } = this;
    const { x, w } = this.column();
    const W = this.canvas.width;
    ctx.fillStyle = C.paper;
    ctx.fillRect(0, 0, W, this.canvas.height);
    // faint grid
    ctx.strokeStyle = "rgba(23,18,10,0.045)";
    ctx.lineWidth = 2;
    for (let gx = 0; gx < W; gx += 64) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, this.canvas.height);
      ctx.stroke();
    }
    const pad = this.narrow ? 36 : 70;
    ctx.fillStyle = C.line;
    ctx.fillRect(x, 96, w, 2);
    ["#d4b27a", "#c9c0b0", "#c9c0b0"].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(x + pad + i * 30, 50, 9, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = C.dim;
    ctx.font = `500 28px ${this.mono}`;
    ctx.textBaseline = "middle";
    ctx.fillText(title, x + pad + 110, 50);
    if (!this.narrow) {
      ctx.fillStyle = C.green;
      ctx.beginPath();
      ctx.arc(x + w - pad - 92, 50, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = `600 26px ${this.mono}`;
      ctx.fillText("LIVE", x + w - pad - 74, 51);
    }
    return { x, w, pad };
  }

  private drawEditor(chars: number, caretOn: boolean) {
    const { ctx } = this;
    const { x, pad } = this.chrome(this.narrow ? "me.ts" : "alfahad.ts · portfolio");
    const size = this.narrow ? 40 : 46;
    const lh = size * 1.55;
    ctx.font = `500 ${size}px ${this.mono}`;
    ctx.textBaseline = "alphabetic";
    const start = x + pad + 90;
    this.code.forEach((_, li) => {
      ctx.fillStyle = "#c4bba9";
      ctx.fillText(String(li + 1).padStart(2, " "), x + pad, 190 + li * lh);
    });
    let left = chars;
    let caret = { cx: start, cy: 190 };
    for (let li = 0; li < this.code.length && left > 0; li++) {
      const y = 190 + li * lh;
      let cx = start;
      for (const [text, color] of this.code[li]) {
        if (left <= 0) break;
        const part = text.slice(0, left);
        ctx.fillStyle = color;
        ctx.fillText(part, cx, y);
        cx += ctx.measureText(part).width;
        left -= part.length;
      }
      caret = { cx, cy: y };
      if (left > 0) {
        left -= 1; // the newline
        caret = { cx: start, cy: y + lh };
      }
    }
    if (caretOn) {
      ctx.fillStyle = C.goldBright;
      ctx.fillRect(caret.cx + 4, caret.cy - size * 0.8, size * 0.5, size);
    }
  }

  private drawSlide(idx: number, t: number, time: number) {
    const { ctx } = this;
    const slide = SLIDES[idx];
    const { x, w, pad } = this.chrome(`slide_${String(idx + 1).padStart(2, "0")}.tsx`);
    const H = this.canvas.height;
    const a = t;
    ctx.globalAlpha = a;
    const tx = this.narrow ? x + w / 2 : x + pad + 40;
    ctx.textAlign = this.narrow ? "center" : "left";
    ctx.textBaseline = "alphabetic";

    ctx.fillStyle = C.gold;
    ctx.font = `600 ${this.narrow ? 26 : 30}px ${this.mono}`;
    ctx.fillText("ALFAHAD ANSARI · FULL STACK & AI", tx, this.narrow ? 190 : 230);

    const big = this.narrow ? 120 : 168;
    ctx.fillStyle = C.ink;
    ctx.font = `700 ${big}px ${this.sans}`;
    ctx.fillText("I build", tx - (1 - a) * 40, (this.narrow ? 330 : 420));
    ctx.fillStyle = C.gold;
    ctx.font = `italic 400 ${big * 1.12}px ${this.serif}`;
    ctx.fillText(slide.word, tx - (1 - a) * 80, (this.narrow ? 470 : 600));

    ctx.fillStyle = C.dim;
    ctx.font = `500 ${this.narrow ? 26 : 32}px ${this.mono}`;
    ctx.fillText(slide.note, tx, this.narrow ? 560 : 700);
    ctx.textAlign = "left";

    // illustration
    // art sits left of the chapter list that overlays the right edge of the page
    const ax = this.narrow ? x + w / 2 - 170 : x + w * 0.53;
    const ay = this.narrow ? 610 : 210;
    const aw = this.narrow ? 340 : w * 0.28;
    const ah = this.narrow ? 170 : H * 0.6;
    this.drawArt(slide.art, ax, ay + (1 - a) * 30, aw, ah, time);
    ctx.globalAlpha = 1;
  }

  private drawArt(kind: string, x: number, y: number, w: number, h: number, time: number) {
    const { ctx } = this;
    const r = 26;
    ctx.fillStyle = "#fbf8f2";
    ctx.strokeStyle = "#ddd3c2";
    ctx.lineWidth = 3;
    roundRect(ctx, x, y, w, h, r);
    ctx.fill();
    ctx.stroke();
    const p = 0.08 * w;
    if (kind === "browser") {
      ctx.fillStyle = C.ink;
      roundRect(ctx, x + p, y + p, w - 2 * p, h * 0.09, 12);
      ctx.fill();
      ctx.fillStyle = C.goldBright;
      roundRect(ctx, x + p, y + h * 0.26, w * 0.44, h * 0.34, 16);
      ctx.fill();
      ctx.fillStyle = "#e7dfd0";
      for (let i = 0; i < 3; i++) {
        roundRect(ctx, x + w * 0.58, y + h * (0.27 + i * 0.11), w * 0.3, h * 0.06, 10);
        ctx.fill();
      }
      for (let i = 0; i < 3; i++) {
        roundRect(ctx, x + p + i * ((w - 2 * p) / 3), y + h * 0.7, (w - 2 * p) / 3 - 14, h * 0.2, 12);
        ctx.fill();
      }
    } else if (kind === "table") {
      for (let i = 0; i < 6; i++) {
        const ry = y + p + i * (h - 2 * p) / 6;
        ctx.fillStyle = i === 0 ? C.ink : i % 2 ? "#efe8db" : "#f7f2e9";
        roundRect(ctx, x + p, ry, w - 2 * p, (h - 2 * p) / 6 - 8, 8);
        ctx.fill();
        if (i > 0) {
          const ok = (i + Math.floor(time)) % 3 !== 0;
          ctx.fillStyle = ok ? C.green : C.goldBright;
          ctx.beginPath();
          ctx.arc(x + w - p - 30, ry + (h - 2 * p) / 12 - 4, 11, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (kind === "nodes") {
      const nodes = [
        [0.18, 0.5],
        [0.5, 0.25],
        [0.5, 0.75],
        [0.82, 0.5],
      ];
      ctx.strokeStyle = "#c9bfae";
      ctx.lineWidth = 5;
      [[0, 1], [0, 2], [1, 3], [2, 3]].forEach(([a, b]) => {
        ctx.beginPath();
        ctx.moveTo(x + nodes[a][0] * w, y + nodes[a][1] * h);
        ctx.lineTo(x + nodes[b][0] * w, y + nodes[b][1] * h);
        ctx.stroke();
      });
      const pulse = (time * 0.6) % 1;
      ctx.fillStyle = C.goldBright;
      ctx.beginPath();
      ctx.arc(x + (0.18 + 0.32 * pulse) * w, y + (0.5 - 0.25 * pulse) * h, 10, 0, Math.PI * 2);
      ctx.fill();
      nodes.forEach(([nx, ny], i) => {
        ctx.fillStyle = i === 0 ? C.goldBright : i === 3 ? C.green : C.ink;
        ctx.beginPath();
        ctx.arc(x + nx * w, y + ny * h, Math.min(w, h) * 0.08, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (kind === "store") {
      // 2x2 product grid + cart badge that ticks up
      const gw = (w - 3 * p) / 2;
      const gh = (h - 3 * p - h * 0.1) / 2;
      for (let i = 0; i < 4; i++) {
        const cx = x + p + (i % 2) * (gw + p);
        const cy = y + p + h * 0.1 + Math.floor(i / 2) * (gh + p);
        ctx.fillStyle = "#f1ebe0";
        roundRect(ctx, cx, cy, gw, gh, 14);
        ctx.fill();
        ctx.fillStyle = i === 1 || i === 2 ? C.goldBright : "#e2d8c6";
        roundRect(ctx, cx + gw * 0.1, cy + gh * 0.1, gw * 0.8, gh * 0.5, 10);
        ctx.fill();
        ctx.fillStyle = C.ink;
        roundRect(ctx, cx + gw * 0.1, cy + gh * 0.7, gw * 0.5, gh * 0.08, 6);
        ctx.fill();
        ctx.fillStyle = C.gold;
        roundRect(ctx, cx + gw * 0.1, cy + gh * 0.84, gw * 0.25, gh * 0.07, 6);
        ctx.fill();
      }
      const n = 1 + (Math.floor(time * 0.8) % 3);
      const bx = x + w - p - h * 0.09;
      const by = y + p + h * 0.02;
      ctx.fillStyle = C.ink;
      roundRect(ctx, bx - h * 0.14, by, h * 0.2, h * 0.07, h * 0.035);
      ctx.fill();
      ctx.fillStyle = C.goldBright;
      ctx.beginPath();
      ctx.arc(bx + h * 0.05, by + h * 0.01, h * 0.035, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = C.ink;
      ctx.font = `700 ${Math.round(h * 0.045)}px ${this.mono}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(n), bx + h * 0.05, by + h * 0.012);
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
    } else if (kind === "api") {
      // live request log: method, endpoint, status
      const rows = [
        ["POST", "/meta/capi", "200"],
        ["GET", "/ga4/report", "200"],
        ["GET", "/gsc/queries", "200"],
        ["POST", "/ads/sync", "201"],
        ["POST", "/webhook/order", "200"],
      ];
      const rh = (h - 2 * p) / rows.length;
      const hot = Math.floor(time * 1.5) % rows.length;
      ctx.font = `600 ${Math.round(Math.min(rh * 0.34, w * 0.045))}px ${this.mono}`;
      ctx.textBaseline = "middle";
      rows.forEach(([m, path, code], i) => {
        const ry = y + p + i * rh;
        ctx.fillStyle = i === hot ? "#efe3c9" : i % 2 ? "#f4efe5" : "#faf6ef";
        roundRect(ctx, x + p, ry + 4, w - 2 * p, rh - 8, 10);
        ctx.fill();
        ctx.fillStyle = m === "GET" ? C.blue : C.gold;
        ctx.fillText(m, x + p * 1.6, ry + rh / 2);
        ctx.fillStyle = C.ink;
        ctx.fillText(path, x + p * 1.6 + w * 0.2, ry + rh / 2);
        ctx.fillStyle = C.green;
        ctx.textAlign = "right";
        ctx.fillText(code, x + w - p * 1.6, ry + rh / 2);
        ctx.textAlign = "left";
      });
      ctx.textBaseline = "alphabetic";
    } else if (kind === "cloud") {
      // uptime bars + a deploy progress bar
      ctx.fillStyle = C.ink;
      ctx.font = `700 ${Math.round(h * 0.075)}px ${this.mono}`;
      ctx.textBaseline = "middle";
      ctx.fillText("99.9% uptime", x + p, y + p + h * 0.04);
      ctx.fillStyle = C.green;
      ctx.beginPath();
      ctx.arc(x + w - p - 10, y + p + h * 0.04, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.textBaseline = "alphabetic";
      const bars = 18;
      const bw = (w - 2 * p) / bars;
      for (let i = 0; i < bars; i++) {
        const v = 0.55 + 0.35 * Math.abs(Math.sin(i * 1.7 + time * 0.9));
        const bh = h * 0.42 * v;
        ctx.fillStyle = i === bars - 1 ? C.goldBright : "#cfe0d2";
        roundRect(ctx, x + p + i * bw + 3, y + h * 0.66 - bh, bw - 6, bh, 6);
        ctx.fill();
      }
      const prog = (time * 0.35) % 1;
      ctx.fillStyle = "#ece4d6";
      roundRect(ctx, x + p, y + h * 0.76, w - 2 * p, h * 0.08, h * 0.04);
      ctx.fill();
      ctx.fillStyle = C.goldBright;
      roundRect(ctx, x + p, y + h * 0.76, (w - 2 * p) * Math.max(0.08, prog), h * 0.08, h * 0.04);
      ctx.fill();
      ctx.fillStyle = C.dim;
      ctx.font = `600 ${Math.round(h * 0.05)}px ${this.mono}`;
      ctx.fillText(prog > 0.92 ? "deployed to production" : "deploying main", x + p, y + h * 0.94);
    } else {
      const bubbles = [
        [0.08, 0.14, 0.6, C.ink],
        [0.32, 0.42, 0.6, C.goldBright],
        [0.08, 0.7, 0.45, C.ink],
      ] as const;
      bubbles.forEach(([bx, by, bw, col], i) => {
        const show = (time * 1.2 + i * 0.4) % 4 > i * 0.6;
        if (!show) return;
        ctx.fillStyle = col;
        roundRect(ctx, x + bx * w, y + by * h, bw * w, h * 0.17, 22);
        ctx.fill();
      });
    }
  }

  private drawFinal(time: number) {
    const { ctx } = this;
    const W = this.canvas.width;
    const H = this.canvas.height;
    ctx.fillStyle = "#12110f";
    ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W / 2, H * 0.45, 20, W / 2, H * 0.45, W * 0.55);
    g.addColorStop(0, "rgba(212,178,122,0.22)");
    g.addColorStop(1, "rgba(212,178,122,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(242,237,228,0.05)";
    ctx.lineWidth = 2;
    for (let gx = 0; gx < W; gx += 64) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, H);
      ctx.stroke();
    }
    for (let gy = 0; gy < H; gy += 64) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(W, gy);
      ctx.stroke();
    }
    if (Math.floor(time * 2) % 2 === 0) {
      ctx.fillStyle = "rgba(212,178,122,0.6)";
      ctx.fillRect(W / 2 - 14, H - 120, 28, 44);
    }
  }

  dispose() {
    this.texture.dispose();
  }
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
