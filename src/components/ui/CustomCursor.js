import React, { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, .info, .soci, .card, [role="button"], [role="tab"], input, select, textarea, label';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const cursorBorderRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const isTouchOnly = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (isTouchOnly) return undefined;

    const cursorEl = cursorRef.current;
    const borderEl = cursorBorderRef.current;
    if (!cursorEl || !borderEl) return undefined;

    let targetX = -100;
    let targetY = -100;
    let borderX = -100;
    let borderY = -100;
    let isVisible = false;
    let isHovering = false;
    let lastCheckedTarget = null;
    let rafId = null;
    let lastTime = 0;

    // Suavizado independiente de los Hz del monitor (fluido y sin quedarse rezagado)
    const FOLLOW_SPEED = 14;

    const setHoverState = (nextHover) => {
      if (isHovering === nextHover) return;
      isHovering = nextHover;
      borderEl.classList.toggle('cursor-hover', nextHover);
    };

    const setVisibility = (nextVisible) => {
      if (isVisible === nextVisible) return;
      isVisible = nextVisible;
      cursorEl.classList.toggle('cursor-visible', nextVisible);
      borderEl.classList.toggle('cursor-visible', nextVisible);
    };

    const updateHoverFromTarget = (target) => {
      if (target === lastCheckedTarget) return;
      lastCheckedTarget = target;

      if (!target || typeof target.closest !== 'function') {
        setHoverState(false);
        return;
      }

      if (target.closest('.cursor-ignore')) {
        setHoverState(false);
        return;
      }

      setHoverState(Boolean(target.closest(INTERACTIVE_SELECTOR)));
    };

    const tick = (now) => {
      rafId = null;
      if (!isVisible) return;

      const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 1 / 60;
      lastTime = now;

      const factor = 1 - Math.exp(-FOLLOW_SPEED * dt);
      const dx = targetX - borderX;
      const dy = targetY - borderY;

      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        borderX = targetX;
        borderY = targetY;
        borderEl.style.transform = `translate3d(${borderX}px, ${borderY}px, 0)`;
        lastTime = 0;
        return;
      }

      borderX += dx * factor;
      borderY += dy * factor;
      borderEl.style.transform = `translate3d(${borderX}px, ${borderY}px, 0)`;

      rafId = requestAnimationFrame(tick);
    };

    const ensureAnimating = () => {
      if (rafId === null) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;

      targetX = event.clientX;
      targetY = event.clientY;

      cursorEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

      if (!isVisible) {
        borderX = targetX;
        borderY = targetY;
        borderEl.style.transform = `translate3d(${borderX}px, ${borderY}px, 0)`;
        setVisibility(true);
      } else {
        ensureAnimating();
      }

      updateHoverFromTarget(event.target);
    };

    const handlePointerDown = (event) => {
      if (event.pointerType === 'touch') return;
      handlePointerMove(event);
    };

    const handleHide = () => {
      setVisibility(false);
      setHoverState(false);
      lastCheckedTarget = null;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleMouseOutWindow = (event) => {
      if (!event.relatedTarget) {
        handleHide();
      }
    };

    // Capture phase en window asegura seguimiento fluido incluso al arrastrar o dibujar en el canvas
    window.addEventListener('pointermove', handlePointerMove, { passive: true, capture: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true, capture: true });
    document.addEventListener('mouseleave', handleHide);
    window.addEventListener('mouseout', handleMouseOutWindow);
    window.addEventListener('blur', handleHide);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove, true);
      window.removeEventListener('pointerdown', handlePointerDown, true);
      document.removeEventListener('mouseleave', handleHide);
      window.removeEventListener('mouseout', handleMouseOutWindow);
      window.removeEventListener('blur', handleHide);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <>
      <div id="cursor" ref={cursorRef} aria-hidden="true" />
      <div id="cursor-border" ref={cursorBorderRef} aria-hidden="true">
        <div className="cursor-border-inner" />
      </div>
    </>
  );
};

export default CustomCursor;