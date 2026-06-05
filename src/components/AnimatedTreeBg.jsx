import { useEffect, useRef } from "react";

const AnimatedTreeBg = () => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const timeRef = useRef(0);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;

      const rect = canvas.parentElement?.getBoundingClientRect();

      const w = rect?.width || canvas.offsetWidth;
      const h = rect?.height || canvas.offsetHeight;

      canvas.width = w * dpr;
      canvas.height = h * dpr;

      ctx.scale(dpr, dpr);

      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };

    resize();

    window.addEventListener("resize", resize);

    const drawBranch = (branch, time) => {
      const { x, y, angle, length, depth, maxDepth } = branch;

      const endX = x + Math.cos(angle) * length;
      const endY = y + Math.sin(angle) * length;

      const depthRatio = 1 - depth / maxDepth;

      const hue = 180 + depthRatio * 40;

      const saturation = 70;

      const lightness = 60;

      const lineWidth = Math.max(1, (maxDepth - depth) * 0.5);

      ctx.strokeStyle = `hsla(${hue}, ${saturation}%, ${lightness}%, 0.7)`;

      ctx.lineWidth = lineWidth;

      ctx.lineCap = "round";

      ctx.beginPath();

      ctx.moveTo(x, y);

      ctx.lineTo(endX, endY);

      ctx.stroke();

      if (Math.random() < 0.02) {
        particlesRef.current.push({
          x: endX,
          y: endY,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5,
          life: 1,
          maxLife: 2,
          size: Math.random() * 2 + 1,
        });
      }

      if (depth < maxDepth) {
        drawBranch(
          {
            x: endX,
            y: endY,
            angle:
              angle -
              Math.PI / 6 +
              Math.sin(time * 0.5 + depth) * 0.15,

            length: length * 0.75,

            depth: depth + 1,

            maxDepth,
          },

          time
        );

        drawBranch(
          {
            x: endX,
            y: endY,
            angle:
              angle +
              Math.PI / 6 +
              Math.cos(time * 0.5 + depth) * 0.15,

            length: length * 0.75,

            depth: depth + 1,

            maxDepth,
          },

          time
        );
      }
    };

    const render = () => {
      const rect = canvas.getBoundingClientRect();

      const width = rect.width || canvas.offsetWidth;

      const height = rect.height || canvas.offsetHeight;

      ctx.fillStyle = "rgba(0,0,0,0.08)";

      ctx.fillRect(0, 0, width, height);

      const rootX = width * 0.75;

      const rootY = height * 0.75;

      drawBranch(
        {
          x: rootX,

          y: rootY,

          angle: -Math.PI / 2,

          length: 70,

          depth: 0,

          maxDepth: 7,
        },

        timeRef.current
      );

      particlesRef.current = particlesRef.current.filter((p) => {
        p.x += p.vx;

        p.y += p.vy;

        p.life -= 0.015;

        if (p.life <= 0) return false;

        ctx.fillStyle = `rgba(255,255,255,${
          p.life / p.maxLife
        })`;

        ctx.beginPath();

        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fill();

        return true;
      });

      timeRef.current += 0.01;

      frameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);

      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 opacity-30"
      style={{ display: "block" }}
    />
  );
};

export default AnimatedTreeBg;