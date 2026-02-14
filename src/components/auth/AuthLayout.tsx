import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';

interface AuthLayoutProps {
    children: React.ReactNode;
    title: string;
    subtitle?: string;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children, title, subtitle }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const location = useLocation();

    useEffect(() => {
        // Page Entry Animation
        if (containerRef.current && cardRef.current) {
            const tl = gsap.timeline();

            // Fade in container
            tl.fromTo(containerRef.current,
                { opacity: 0 },
                { opacity: 1, duration: 0.5, ease: 'power2.out' }
            );

            // Slide up card
            tl.fromTo(cardRef.current,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
                "-=0.3"
            );
        }
    }, [location.pathname]); // Re-run on route change for smooth transition feel if needed, though usually mapped by mount.

    return (
        <div
            ref={containerRef}
            className="min-h-screen w-full flex items-center justify-center bg-[#fffcf7] p-4 font-inter"
        >
            {/* Optional Background Decoration (Subtle Blobs) if needed for "premium" feel, but sticking to clean instructions first */}

            <div
                ref={cardRef}
                className="w-full max-w-[420px] bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 md:p-12 relative overflow-hidden"
            >
                {/* Header */}
                <div className="mb-8 text-center">
                    <h1 className="font-playfair font-semibold text-3xl text-[#2c2c2c] mb-2 bg-gradient-to-r from-[#2c2c2c] to-[#728291] bg-clip-text text-transparent">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="text-[#728291] text-sm">
                            {subtitle}
                        </p>
                    )}
                </div>

                {children}

                {/* Footer decorations or branding could go here */}
            </div>

            {/* Simple Footer Brand */}
            <div className="absolute bottom-6 text-center w-full pointer-events-none">
                <p className="text-[#728291]/40 text-xs font-playfair tracking-widest uppercase">AASHRAY &bull; Safe Housing</p>
            </div>
        </div>
    );
};

export default AuthLayout;
