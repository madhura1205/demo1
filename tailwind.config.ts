import type { Config } from 'tailwindcss'

export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                warmBg: '#fffcf7',
                primaryGreen: '#c3d8b9',
                secondaryGreen: '#e5f0d0',
                accentBlue: '#a1b5d8',
                neutralDark: '#728291',
            },
            fontFamily: {
                playfair: ['"Playfair Display"', 'serif'],
                inter: ['Inter', 'sans-serif'],
            },
            animation: {
                'scale-up': 'scaleUp 0.5s ease-out forwards',
                'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
                'blur-fade': 'blurFade 0.8s ease-out forwards',
            },
            keyframes: {
                scaleUp: {
                    '0%': { transform: 'scale(0.95)', opacity: '0' },
                    '100%': { transform: 'scale(1)', opacity: '1' },
                },
                fadeInUp: {
                    '0%': { transform: 'translateY(80px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                blurFade: {
                    '0%': { filter: 'blur(8px)', opacity: '0' },
                    '100%': { filter: 'blur(0)', opacity: '1' },
                },
            },
            transitionTimingFunction: {
                'premium': 'cubic-bezier(0.4, 0, 0.2, 1)',
            },
        },
    },
    plugins: [],
} satisfies Config
