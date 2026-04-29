import { useMouseContext } from '../context/MouseContext';
import './CustomCursor.css';

export default function CustomCursor() {
  const { smoothPosition, position, isHovering, hoverType, isMobile } = useMouseContext();

  if (isMobile) return null;

  return (
    <>
      {/* Core dot — follows raw position for responsiveness */}
      <div
        className={`cursor-dot ${isHovering ? 'cursor-dot--hover' : ''}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />

      {/* Trailing ring — follows smoothed position for premium feel */}
      <div
        className={`cursor-ring ${isHovering ? `cursor-ring--hover cursor-ring--${hoverType || 'default'}` : ''}`}
        style={{
          left: `${smoothPosition.x}px`,
          top: `${smoothPosition.y}px`,
        }}
      >
        {isHovering && hoverType === 'view' && <span className="cursor-ring__text">View</span>}
        {isHovering && hoverType === 'click' && <span className="cursor-ring__text">Click</span>}
      </div>

      {/* Glow trail */}
      <div
        className="cursor-glow"
        style={{
          left: `${smoothPosition.x}px`,
          top: `${smoothPosition.y}px`,
        }}
      />
    </>
  );
}
