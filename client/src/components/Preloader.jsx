import { useEffect, useState } from "react";

export function Preloader() {
  const [count, setCount] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 750;
    let raf;
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      setCount(Math.round(100 * (1 - Math.pow(1 - t, 3))));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setHidden(true), 180);
        document.body.classList.add("loaded");
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className={`preloader${hidden ? " hidden" : ""}`} id="preloader" aria-hidden="true">
      <div className="preloader-logo">
        <img src="/Assets/moldrivo-logo.jpg" alt="Moldrivo" />
        <div className="preloader-ring"></div>
      </div>
      <div className="preloader-count">{String(count).padStart(3, "0")}</div>
    </div>
  );
}