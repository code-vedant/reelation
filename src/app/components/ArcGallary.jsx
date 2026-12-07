"use client";

import { useEffect, useRef } from "react";

/**
 * Curved, endlessly scrolling video gallery.
 *
 * - Cards are positioned with JS and wrap around with modulo, so after the
 *   last video the first one follows immediately: no gap, no jump.
 * - Each card is tilted (rotateY) and scaled by its distance from the centre,
 *   which gives the concave "looking into an arc" look of the reference.
 * - Hover pauses, reduced-motion users get a static arc.
 *
 * Put the component inside components/ArcGallery.jsx and import it in page.
 */

const COUNT = 20; // cards rendered; must cover (viewport + 2 cards) — fine up to ~2800px wide
const SPEED = 0.035; // px per ms  (~35px/s)

export default function ArcGallery({ videos }) {
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const paused = useRef(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf;
    let last = performance.now();
    let offset = 0;

    const render = (now) => {
      const dt = Math.min(now - last, 50); // ignore long gaps (background tab)
      last = now;

      const W = stage.clientWidth;
      const mobile = W < 768;
      const cw = mobile ? 118 : Math.round(Math.min(Math.max(W * 0.115, 180), 280)); // card width grows with screen
      const ch = mobile ? 210 : Math.round(cw * 1.66); // card height (before scaling)
      const step = cw + (mobile ? 10 : 12);
      const total = COUNT * step;

      if (!paused.current && !reduce) offset = (offset + dt * SPEED) % total;

      cardRefs.current.forEach((el, i) => {
        if (!el) return;

        // wrap position into [-step, total - step) so cards re-enter from the right
        let x = (((i * step - offset) % total) + total) % total;
        x -= step;

        const d = (x + cw / 2 - W / 2) / (W / 2); // -1 (left edge) … 1 (right edge)
        const a = Math.min(Math.abs(d), 1.25);
        const angle = -Math.sign(d) * Math.min(a, 1.1) * 38; // tilt toward centre
        const scaleY = 0.62 + 0.4 * Math.pow(Math.min(a, 1), 1.5); // small centre, tall edges

        el.style.width = `${cw}px`;
        el.style.height = `${ch}px`;
        el.style.marginTop = `${-ch / 2}px`;
        el.style.transform = `translate3d(${x}px,0,0) rotateY(${angle}deg) scale(1,${scaleY})`;
      });

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className="arc-gallery"
      ref={stageRef}
      aria-hidden="true"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
    >
      {Array.from({ length: COUNT }, (_, i) => (
        <div
          className="arc-card"
          key={i}
          ref={(el) => (cardRefs.current[i] = el)}
        >
          <video
            src={videos[i % videos.length]}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <div className="arc-overlay" />
        </div>
      ))}
    </div>
  );
}