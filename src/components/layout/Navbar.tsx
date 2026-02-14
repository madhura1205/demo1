import React, { useEffect, useState } from 'react';
import { cn } from '@/utils/helpers';

const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 80);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { label: 'Discover', href: '#discover' },
        { label: 'Match', href: '#match' },
        { label: 'Safety', href: '#safety' },
    ];

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-premium',
                isScrolled ? 'glass shadow-premium' : 'bg-transparent'
            )}
        >
            <div className="max-w-[1400px] mx-auto px-6 md:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="text-2xl font-playfair font-bold text-neutralDark">
                        AASHRAY
                    </div>

                    {/* Navigation Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.label === 'Discover' ? '/discover' : link.href}
                                className="relative text-neutralDark font-medium interactive group"
                            >
                                {link.label}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accentBlue transition-all duration-300 group-hover:w-full" />
                            </a>
                        ))}
                        <button className="px-5 py-2 rounded-full border-2 border-neutralDark text-neutralDark font-medium hover:bg-neutralDark hover:text-white transition-all duration-300">
                            Login
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
