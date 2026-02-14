// Design System Constants

export const COLORS = {
    warmBg: '#fffcf7',
    primaryGreen: '#c3d8b9',
    secondaryGreen: '#e5f0d0',
    accentBlue: '#a1b5d8',
    neutralDark: '#728291',
} as const;

export const ANIMATION_DURATIONS = {
    fast: 0.2,
    normal: 0.3,
    slow: 0.6,
    construction: 2.5,
} as const;

export const EASING = {
    premium: 'cubic-bezier(0.4, 0, 0.2, 1)',
    elastic: 'elastic.out(1, 0.5)',
    power3: 'power3.out',
    power2: 'power2.out',
} as const;

export const BREAKPOINTS = {
    mobile: 640,
    tablet: 768,
    desktop: 1024,
    wide: 1280,
} as const;

export const SCROLL_TRIGGER_CONFIG = {
    hero: {
        start: 'top top',
        end: '+=150%',
        scrub: 0.5,
    },
} as const;
