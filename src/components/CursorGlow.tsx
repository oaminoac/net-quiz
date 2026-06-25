import { useEffect } from "react";

export default function CursorGlow() {
  useEffect(() => {
    const glow = document.getElementById("cursor-glow");
    if (!glow) return;

    let raf = 0;
    let mx = -999;
    let my = -999;

    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const tick = () => {
      glow.style.translate = `${mx - glow.offsetWidth / 2}px ${my - glow.offsetHeight / 2}px`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      id="cursor-glow"
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 size-[36rem] opacity-70 z-0"
      style={{
        translate: "-18rem -18rem",
        background:
          "radial-gradient(circle, color-mix(in srgb, var(--color-accent) 9%, transparent) 0%, transparent 62%)",
      }}
    />
  );
}
