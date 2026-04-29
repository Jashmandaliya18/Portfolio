import { createContext, useContext, useEffect, useRef, useState, useCallback } from 'react';

const MouseContext = createContext({
  position: { x: 0, y: 0 },
  smoothPosition: { x: 0, y: 0 },
  normalizedPosition: { x: 0, y: 0 },
  isHovering: false,
  hoverType: null,
  setHoverState: () => {},
  isMobile: false,
});

export function useMouseContext() {
  return useContext(MouseContext);
}

/**
 * Custom hook for parallax transforms.
 * @param {number} depth - Parallax intensity multiplier (e.g. 0.02 = subtle, 0.08 = strong)
 * @param {boolean} tilt - Whether to apply 3D tilt rotation
 */
export function useParallax(depth = 0.03, tilt = false) {
  const { normalizedPosition, isMobile } = useMouseContext();

  if (isMobile) return {};

  const x = normalizedPosition.x * depth * 100;
  const y = normalizedPosition.y * depth * 100;

  const style = {
    transform: tilt
      ? `translate3d(${x}px, ${y}px, 0) rotateY(${normalizedPosition.x * depth * 15}deg) rotateX(${-normalizedPosition.y * depth * 15}deg)`
      : `translate3d(${x}px, ${y}px, 0)`,
    transition: 'transform 0.1s ease-out',
  };

  return style;
}

export function MouseProvider({ children }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [smoothPosition, setSmoothPosition] = useState({ x: 0, y: 0 });
  const [normalizedPosition, setNormalizedPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [hoverType, setHoverType] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  
  // Track magnetic targets
  const [magnetTarget, setMagnetTarget] = useState(null);

  const posRef = useRef({ x: 0, y: 0 });
  const smoothRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  // Detect mobile
  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Track raw mouse position
  useEffect(() => {
    if (isMobile) return;

    const onMouseMove = (e) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      setPosition({ x: e.clientX, y: e.clientY });

      // Normalized: -1 to 1 from center
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      setNormalizedPosition({ x: nx, y: ny });
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [isMobile]);

  // Smooth lerp loop
  useEffect(() => {
    if (isMobile) return;

    const LERP = 0.08;

    const animate = () => {
      smoothRef.current = {
        x: smoothRef.current.x + (posRef.current.x - smoothRef.current.x) * LERP,
        y: smoothRef.current.y + (posRef.current.y - smoothRef.current.y) * LERP,
      };
      setSmoothPosition({ ...smoothRef.current });
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, [isMobile]);

  const setHoverState = useCallback((hovering, type = null) => {
    setIsHovering(hovering);
    setHoverType(type);
  }, []);

  return (
    <MouseContext.Provider
      value={{
        position,
        smoothPosition,
        normalizedPosition,
        isHovering,
        hoverType,
        setHoverState,
        isMobile,
      }}
    >
      {children}
    </MouseContext.Provider>
  );
}
