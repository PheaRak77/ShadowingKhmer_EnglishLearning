import React, { memo } from 'react';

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

function AppleSpinner({ size = 'md', className = 'text-slate-700', label = 'Loading' }) {
  return (
    <span
      role="status"
      aria-label={label}
      className={`relative inline-block shrink-0 ${SIZE_CLASSES[size] || SIZE_CLASSES.md} ${className}`}
    >
      {BLADES.map((blade) => (
        <span
          key={blade.angle}
          style={{
            transform: `rotate(${blade.angle}deg)`,
          }}
          className="apple-spinner-blade-wrap"
        >
          <span
            style={{ animationDelay: blade.delay }}
            className="apple-spinner-blade"
          />
        </span>
      ))}
    </span>
  );
}

export default memo(AppleSpinner);
