import { useCallback } from 'react';
import { useMouseContext } from '../context/MouseContext';

/**
 * Wrapper that adds hover state tracking for the custom cursor.
 * @param {string} hoverType - 'default' | 'view' | 'click'
 */
export default function Hoverable({
  children,
  hoverType = 'default',
  className = '',
  as: Component = 'div',
  ...props
}) {
  const { setHoverState, isMobile } = useMouseContext();

  const onEnter = useCallback(() => {
    if (!isMobile) setHoverState(true, hoverType);
  }, [setHoverState, hoverType, isMobile]);

  const onLeave = useCallback(() => {
    if (!isMobile) setHoverState(false, null);
  }, [setHoverState, isMobile]);

  return (
    <Component
      className={className}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      {...props}
    >
      {children}
    </Component>
  );
}
