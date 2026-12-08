import { useRef, useState } from 'react';
import './Tilt3D.css';

export function Tilt3D({
  children,
  className = '',
  maxTilt = 7,
  scale = 1.015,
  glare = true,
}) {
  const containerRef = useRef(null);
  const [style, setStyle] = useState({
    '--tilt-x': '0deg',
    '--tilt-y': '0deg',
    '--tilt-scale': 1,
    '--glare-x': '50%',
    '--glare-y': '50%',
    '--glare-opacity': 0,
  });

  const canAnimate = () => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    return !reduced && finePointer;
  };

  const handleMouseMove = (event) => {
    if (!canAnimate() || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width;
    const relY = (event.clientY - rect.top) / rect.height;

    const rotateY = ((relX - 0.5) * 2 * maxTilt).toFixed(2);
    const rotateX = ((0.5 - relY) * 2 * maxTilt).toFixed(2);

    setStyle({
      '--tilt-x': `${rotateX}deg`,
      '--tilt-y': `${rotateY}deg`,
      '--tilt-scale': scale,
      '--glare-x': `${(relX * 100).toFixed(1)}%`,
      '--glare-y': `${(relY * 100).toFixed(1)}%`,
      '--glare-opacity': glare ? 1 : 0,
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      '--tilt-x': '0deg',
      '--tilt-y': '0deg',
      '--tilt-scale': 1,
      '--glare-x': '50%',
      '--glare-y': '50%',
      '--glare-opacity': 0,
    });
  };

  return (
    <div
      ref={containerRef}
      className={`tilt-3d ${className}`}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="tilt-3d__inner">
        {children}
        {glare && <div className="tilt-3d__glare" aria-hidden="true" />}
      </div>
    </div>
  );
}
