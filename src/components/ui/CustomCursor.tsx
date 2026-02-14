import React, { useEffect, useRef } from 'react';

const CustomCursor: React.FC = () => {
    const cursorRef = useRef<HTMLDivElement>(null);
    const cursorRingRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const cursorRing = cursorRingRef.current;

        if (!cursor || !cursorRing) return;

        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;

        const handleMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            cursor.style.left = `${mouseX}px`;
            cursor.style.top = `${mouseY}px`;
        };

        const animateCursorRing = () => {
            const dx = mouseX - cursorX;
            const dy = mouseY - cursorY;

            cursorX += dx * 0.1; // Lag effect
            cursorY += dy * 0.1;

            cursorRing.style.left = `${cursorX}px`;
            cursorRing.style.top = `${cursorY}px`;

            requestAnimationFrame(animateCursorRing);
        };

        const handleMouseEnter = () => {
            cursorRing.classList.add('active');
        };

        const handleMouseLeave = () => {
            cursorRing.classList.remove('active');
        };

        // Add event listeners
        document.addEventListener('mousemove', handleMouseMove);

        // Add hover listeners to interactive elements
        const interactiveElements = document.querySelectorAll('a, button, .interactive');
        interactiveElements.forEach((el) => {
            el.addEventListener('mouseenter', handleMouseEnter);
            el.addEventListener('mouseleave', handleMouseLeave);
        });

        animateCursorRing();

        return () => {
            document.removeEventListener('mousemove', handleMouseMove);
            interactiveElements.forEach((el) => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
        };
    }, []);

    return (
        <>
            <div ref={cursorRef} className="custom-cursor" />
            <div ref={cursorRingRef} className="custom-cursor-ring">
                <span className="custom-cursor-text">EXPLORE</span>
            </div>
        </>
    );
};

export default CustomCursor;
