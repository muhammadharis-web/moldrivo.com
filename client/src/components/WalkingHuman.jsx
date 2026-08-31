import { useEffect, useRef } from "react";
import { useThemeContext } from "../context/ThemeContext";

const BONES = [
  ["head", "neck"],
  ["neck", "shL"], ["neck", "shR"],
  ["shL", "elL"], ["elL", "hL"],
  ["shR", "elR"], ["elR", "hR"],
  ["neck", "hip"],
  ["hip", "hipL"], ["hip", "hipR"],
  ["hipL", "kL"], ["kL", "aL"], ["aL", "fL"],
  ["hipR", "kR"], ["kR", "aR"], ["aR", "fR"],
];

export function WalkingHuman() {
  const canvasRef = useRef(null);
  const { isDark } = useThemeContext();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let raf = 0;
    let running = true;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const line = (a) => (isDark ? `rgba(210, 218, 255, ${a})` : `rgba(46, 60, 120, ${a})`);
    const accent = (a) => (isDark ? `rgba(167, 255, 60, ${a})` : `rgba(46, 139, 255, ${a})`);
    const dotFill = () => accent(0.95);
    const headFill = () => accent(0.95);

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Build a walking pose. Returns map of joint name -> {x, y} in local
    // coordinates where the figure faces +x, scaled so height ~ H.
    const pose = (phase) => {
      const H = 1;
      const stride = 0.22 * H;
      const stepRise = 0.15 * H;
      const legLen = 0.62 * H;
      const hipY = -0.10 * H;
      const bob = Math.sin(phase * 2) * 0.02 * H;
      const j = {};

      j.head = { x: 0, y: -0.72 * H };
      j.neck = { x: 0, y: -0.58 * H + bob };

      const shoulderY = -0.52 * H + bob;
      j.shL = { x: -0.09 * H, y: shoulderY };
      j.shR = { x: 0.09 * H, y: shoulderY };

      const hip = { x: 0, y: hipY + bob };
      j.hip = hip;

      j.hipL = { x: -0.05 * H, y: hip.y };
      j.hipR = { x: 0.05 * H, y: hip.y };

      // Legs — one side offset by PI so they alternate.
      for (const s of [["L", -1], ["R", 1]]) {
        const tag = s[0];
        const side = s[1];
        const th = phase + (tag === "L" ? Math.PI : 0);

        const hx = hip.x + side * 0.04 * H;
        const hy = hip.y;

        const fx = hx + Math.sin(th) * stride;
        const lift = Math.max(0, Math.sin(th)) * stepRise;
        const fy = hy + legLen - lift;

        const kx = (hx + fx) / 2 - (lift > 0.001 ? 0.10 * H : 0.02 * H);
        const ky = (hy + fy) / 2 + Math.abs(fx - hx) * 0.35;

        j["k" + tag] = { x: kx, y: ky };
        j["a" + tag] = { x: fx, y: fy + 0.03 * H };
        j["f" + tag] = { x: fx + side * 0.05 * H + 0.06 * H, y: fy + 0.04 * H };
      }

      // Arms — swing opposite to the same-side leg.
      const armSwing = 0.40 * H;
      for (const s of [["L", -1], ["R", 1]]) {
        const tag = s[0];
        const side = s[1];
        const armTh = phase + (tag === "L" ? Math.PI : 0) + Math.PI;

        const sh = j["sh" + tag];
        const hx = sh.x + Math.sin(armTh) * armSwing;
        const hY = sh.y + 0.34 * H + Math.max(0, -Math.sin(armTh)) * 0.02 * H;

        const ex = (sh.x + hx) / 2 + side * 0.05 * H;
        const ey = (sh.y + hY) / 2 - 0.02 * H;

        j["el" + tag] = { x: ex, y: ey };
        j["h" + tag] = { x: hx, y: hY };
      }

      return j;
    };

    const draw = (t) => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);

      const scale = Math.max(70, Math.min(height * 0.30, 210));
      const speed = 0.019;
      const phase = (t * speed) % (Math.PI * 2);
      const px = (t * 0.00022 * width + width * 0.15) % (width + 300) - 150;
      const baseY = height * 0.80;

      const j = pose(phase);

      let joints = {};
      for (const k in j) {
        joints[k] = {
          x: px + j[k].x * scale,
          y: baseY + j[k].y * scale,
        };
      }

      // Soft glow behind the figure so it reads against any background
      const glowY = (j.head.y + j.fL.y) / 2;
      const feetTop = joints.fR.y;
      const centerX = px;
      const centerY = baseY + glowY * scale;
      const glowR = (feetTop - joints.head.y) * 1.5;
      const g = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, glowR);
      g.addColorStop(0, accent(0.16));
      g.addColorStop(1, accent(0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(centerX, centerY, glowR, 0, Math.PI * 2);
      ctx.fill();

      // Bones
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = line(0.5);
      for (const [a, b] of BONES) {
        ctx.beginPath();
        ctx.moveTo(joints[a].x, joints[a].y);
        ctx.lineTo(joints[b].x, joints[b].y);
        ctx.stroke();
      }

      // Dots (joints) — the "made of dots" body
      for (const k in joints) {
        const p = joints[k];
        const isHead = k === "head";
        const r = isHead ? 6 : 2.8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = isHead ? headFill() : dotFill();
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [isDark]);

  return <canvas ref={canvasRef} className="idea-bg-canvas" aria-hidden="true" />;
}
