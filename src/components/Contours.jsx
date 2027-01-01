import { useEffect, useRef } from "react";

// A small, fixed dither pattern keeps the grain still as the contour lines drift.
const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

function paint(ctx, pixels, time, side, inline) {
  const { width, height, data } = pixels;
  const t = time * 0.00013 + side * 7;
  for (let y = 0; y < height; y++) {
    const v = y / 85;
    const wind = Math.sin(v * 1.7 + t) * 0.34 + Math.sin(v * 3.3 - t) * 0.09;
    for (let x = 0; x < width; x++) {
      const u = x / 85;
      const bend = u + wind + 0.25 * Math.sin(u * 2 + v + t);
      const field = bend + 0.38 * Math.cos(v * 1.4 - bend * 2 - t)
        + 0.2 * Math.sin(bend * 3 + v * 2.4 + t);
      const ridge = Math.abs(Math.sin(field * 13));
      const light = 0.5 + 0.5 * Math.sin(field * 2.6 - t);
      const grain = bayer[(y % 4) * 4 + x % 4] / 16;
      const ink = (0.12 + light * 0.43 + Math.max(0, 1 - ridge * 4) * 0.72);
      const strength = Math.max(0, ink - grain * 0.52) * (inline ? 0.8 : 1 - x / width);
      const i = (y * width + x) * 4;
      data[i] = 155;
      data[i + 1] = 130;
      data[i + 2] = 240;
      data[i + 3] = strength * 104;
    }
  }
  ctx.putImageData(pixels, 0, 0);
}

export default function Contours({ frameRef }) {
  const margins = useRef(null);
  const inline = !frameRef;
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const canvases = Array.from(margins.current.children);
    let layers = [];
    let timer;

    function draw() {
      const time = motion.matches ? 0 : performance.now();
      layers.forEach(({ ctx, pixels }, side) => paint(ctx, pixels, time, side, inline));
      if (!motion.matches && layers.length) timer = setTimeout(draw, 65);
    }

    function resize() {
      clearTimeout(timer);
      const width = inline ? margins.current.clientWidth : Math.floor(frameRef.current.getBoundingClientRect().left);
      const height = inline ? margins.current.clientHeight : window.innerHeight;
      margins.current.style.setProperty("--gutter", width + "px");
      layers = [];
      if (width < 48 || !height || document.hidden) return;
      layers = canvases.map(canvas => {
        canvas.width = Math.ceil(width / 2);
        canvas.height = Math.ceil(height / 2);
        const ctx = canvas.getContext("2d");
        return { ctx, pixels: ctx.createImageData(canvas.width, canvas.height) };
      });
      draw();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(inline ? margins.current : document.documentElement);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", resize);
    motion.addEventListener("change", resize);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", resize);
      motion.removeEventListener("change", resize);
    };
  }, [frameRef, inline]);

  if (inline) return <div className="inline-contours" ref={margins} aria-hidden="true"><canvas /></div>;
  return <div className="contours" ref={margins} aria-hidden="true"><canvas /><canvas /></div>;
}
