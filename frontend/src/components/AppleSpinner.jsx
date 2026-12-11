import React, { memo, useEffect, useRef } from 'react';

const BLADES = Array.from({ length: 12 }, (_, i) => ({
  angle: i * 30,
  delay: `${(-1.0 + i * (1 / 12)).toFixed(3)}s`,
}));

const SIZE_CLASSES = {
  sm: 'w-5 h-5',
  md: 'w-7 h-7',
  lg: 'w-9 h-9',
  xl: 'w-11 h-11',
};

function AppleSpinner({
  size = 'md',
  className = 'text-slate-700',
  label = 'Loading',
  showPercent = false,
  initialPercent = 0,
}) {
  const pctRef = useRef(null);

  // Zero-rerender smooth asymptotic progress counter (initialPercent -> 99%)
  useEffect(() => {
    if (!showPercent) return undefined;
    let rafId = null;
    let pct = Math.min(98, Math.max(0, Number(initialPercent) || 0));
    let lastShown = -1;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(80, Math.max(8, now - lastTime));
      lastTime = now;
      // Smoothly ease fast early, slow gently near 99% while awaiting completion
      const step = pct < 75 ? dt * 0.065 : pct < 92 ? dt * 0.022 : dt * 0.005;
      pct = Math.min(99, pct + step);

      const rounded = Math.round(pct);
      if (rounded !== lastShown && pctRef.current) {
        lastShown = rounded;
        pctRef.current.textContent = `${rounded}%`;
      }
      if (rounded < 99) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    if (pctRef.current) {
      pctRef.current.textContent = `${Math.round(pct)}%`;
    }
    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [showPercent, initialPercent]);

  return (
    <span
      role="status"
      aria-label={label}
      className={`inline-flex flex-col items-center justify-center gap-2 shrink-0 ${className}`}
    >
      <span className={`relative inline-block shrink-0 ${SIZE_CLASSES[size] || SIZE_CLASSES.md}`}>
        {BLADES.map((blade) => (
          <span
            key={blade.angle}
            style={{
              transform: `rotate(${blade.angle}deg)`,
            }}
            className="apple-spinner-blade-wrap"
          >
            <span style={{ animationDelay: blade.delay }} className="apple-spinner-blade" />
          </span>
        ))}
      </span>

      {showPercent && (
        <span
          ref={pctRef}
          className="text-[11px] sm:text-xs font-semibold tracking-wide opacity-75 tabular-nums leading-none"
        >
          {Math.round(Math.min(99, Math.max(0, Number(initialPercent) || 0)))}%
        </span>
      )}
    </span>
  );
}

export default memo(AppleSpinner);
