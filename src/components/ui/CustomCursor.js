import React, { useEffect, useRef, useCallback } from 'react';

const CustomCursor = () => {
    const cursorPos = useRef({ x: -100, y: -100 });
    const cursorBorderPos = useRef({ x: -100, y: -100 });
    const hasMoved = useRef(false);

    const cursorRef = useRef(null);
    const cursorBorderRef = useRef(null);

    // Velocidad de movimiento del borde (suavizado). ¡Valor más alto para más arrastre!
    const easting = 30;

    const updateCursorPosition = useCallback((event) => {
        const x = event.clientX;
        const y = event.clientY;

        cursorPos.current = { x, y };

        if (!hasMoved.current) {
            hasMoved.current = true;
            cursorBorderPos.current = { x, y };
        }

        if (cursorRef.current) {
            const halfW = cursorRef.current.offsetWidth / 2;
            const halfH = cursorRef.current.offsetHeight / 2;
            cursorRef.current.style.transform = `translate3d(${x - halfW}px, ${y - halfH}px, 0)`;
        }
    }, []);

    const handleHover = useCallback((event) => {
        const target = event.target;
        if (!target || typeof target.closest !== 'function') return;

        if (target.closest('.cursor-ignore')) {
            return;
        }

        const isInteractive = Boolean(
            target.closest('a, button, .info, .soci, .card, [role="button"], [role="tab"]')
        );

        if (cursorBorderRef.current) {
            if (event.type === 'mouseover' && isInteractive) {
                cursorBorderRef.current.style.mixBlendMode = 'difference';
                cursorBorderRef.current.style.background = '#3ed9a6';
                cursorBorderRef.current.style.width = '30px';
                cursorBorderRef.current.style.height = '30px';
            } else if (event.type === 'mouseout') {
                const related = event.relatedTarget;
                if (
                    related &&
                    typeof related.closest === 'function' &&
                    related.closest('a, button, .info, .soci, .card, [role="button"], [role="tab"]')
                ) {
                    return;
                }
                cursorBorderRef.current.style.mixBlendMode = 'normal';
                cursorBorderRef.current.style.background =
                    'radial-gradient(circle, #3ed9a6 10%, rgba(255, 255, 255, 0) 60%)';
                cursorBorderRef.current.style.width = '70px';
                cursorBorderRef.current.style.height = '70px';
            }
        }
    }, []);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        // Solo desactivar en dispositivos exclusivamente táctiles (sin puntero fino/hover)
        const isTouchOnly = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
        if (isTouchOnly) return;

        let animationFrameId;
        let isRunning = true;

        const loop = () => {
            if (!isRunning) return;
            const targetPos = cursorPos.current;
            const currentBorderPos = cursorBorderPos.current;

            const newX = currentBorderPos.x + (targetPos.x - currentBorderPos.x) / easting;
            const newY = currentBorderPos.y + (targetPos.y - currentBorderPos.y) / easting;

            cursorBorderPos.current = { x: newX, y: newY };

            if (cursorBorderRef.current && hasMoved.current) {
                const halfW = cursorBorderRef.current.offsetWidth / 2;
                const halfH = cursorBorderRef.current.offsetHeight / 2;
                cursorBorderRef.current.style.transform = `translate3d(${newX - halfW}px, ${newY - halfH}px, 0)`;
            }

            animationFrameId = requestAnimationFrame(loop);
        };

        document.addEventListener('mousemove', updateCursorPosition, { passive: true });
        document.addEventListener('mouseover', handleHover);
        document.addEventListener('mouseout', handleHover);

        animationFrameId = requestAnimationFrame(loop);

        return () => {
            isRunning = false;
            document.removeEventListener('mousemove', updateCursorPosition);
            document.removeEventListener('mouseover', handleHover);
            document.removeEventListener('mouseout', handleHover);
            cancelAnimationFrame(animationFrameId);
        };
    }, [updateCursorPosition, handleHover]);

    return (
        <>
            <div id="cursor" ref={cursorRef} />
            <div id="cursor-border" ref={cursorBorderRef} />
        </>
    );
};

export default CustomCursor;