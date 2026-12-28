import { useEffect, useRef } from "react";
import { ACCENT, useMode } from "../context/ModeContext";

const W = 20, H = 15, S = 24;

/** The C++ Snake game, playing itself. Pauses when off screen. */
export function SnakeBoard() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { mode } = useMode();
  const color = useRef<string>(ACCENT[mode]);
  const paint = useRef<() => void>(() => {});

  useEffect(() => { color.current = ACCENT[mode]; paint.current(); }, [mode]);

  useEffect(() => {
    const cv = ref.current!, g = cv.getContext("2d")!;
    let snake = Array.from({ length: 9 }, (_, i) => [11 - i, 7]);
    let fruit = [16, 4];
    const hit = (x: number, y: number) => x < 0 || y < 0 || x >= W || y >= H || snake.some(([a, b]) => a === x && b === y);

    const block = (x: number, y: number, c: string) => {
      g.fillStyle = c;
      g.fillRect(x * S + 1.5, y * S + 1.5, S - 3, S - 3);
    };
    paint.current = () => {
      g.fillStyle = "#0b0e16"; g.fillRect(0, 0, cv.width, cv.height);
      g.fillStyle = "rgba(255,255,255,.07)";
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) g.fillRect(x * S + S / 2 - 1, y * S + S / 2 - 1, 2, 2);
      block(fruit[0], fruit[1], "#f0b23c");
      snake.forEach(([x, y], i) => block(x, y, i === 0 ? "#eaf0fb" : color.current));
    };
    const step = () => {
      const [hx, hy] = snake[0];
      const go = [[1, 0], [-1, 0], [0, 1], [0, -1]]
        .map(([dx, dy]) => [hx + dx, hy + dy])
        .filter(([x, y]) => !hit(x, y))
        .sort((a, b) => Math.abs(a[0] - fruit[0]) + Math.abs(a[1] - fruit[1]) - Math.abs(b[0] - fruit[0]) - Math.abs(b[1] - fruit[1]))[0];
      if (!go || snake.length > 26) { snake = Array.from({ length: 6 }, (_, i) => [8 - i, 7]); fruit = [16, 4]; }
      else {
        snake.unshift(go);
        if (go[0] === fruit[0] && go[1] === fruit[1]) {
          do fruit = [1 + Math.floor(Math.random() * (W - 2)), 1 + Math.floor(Math.random() * (H - 2))];
          while (hit(fruit[0], fruit[1]));
        } else snake.pop();
      }
      paint.current();
    };
    paint.current();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer);
      if (e.isIntersecting) timer = window.setInterval(step, 150);
    });
    io.observe(cv);
    return () => { clearInterval(timer); io.disconnect(); };
  }, []);

  return <canvas ref={ref} width={W * S} height={H * S} className="snake" aria-hidden="true" />;
}
