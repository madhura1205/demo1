import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ANIMATION_DURATIONS, EASING } from '@/utils/constants';

gsap.registerPlugin(ScrollTrigger);

/**
 * PHASE 1: Building Construction Animation (0s - 2.5s)
 * Runs on page load - building forms from ground up
 */
export const createConstructionTimeline = (): gsap.core.Timeline => {
    const tl = gsap.timeline({
        defaults: {
            ease: EASING.power3,
        },
    });

    // Fade in the entire 3D canvas
    tl.fromTo(
        '.building-canvas',
        {
            opacity: 0,
            scale: 0.8,
        },
        {
            opacity: 1,
            scale: 1,
            duration: 1.5,
            ease: EASING.power2,
        }
    );

    // Hero text appears (1.0s - 2.4s)
    tl.fromTo(
        '.hero-title',
        {
            y: 40,
            opacity: 0,
        },
        {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: EASING.power2,
        },
        '-=0.8'
    );

    tl.fromTo(
        '.hero-subtitle',
        {
            y: 30,
            opacity: 0,
        },
        {
            y: 0,
            opacity: 1,
            duration: 0.6,
        },
        '-=0.4'
    );

    tl.fromTo(
        '.hero-cta',
        {
            opacity: 0,
        },
        {
            opacity: 1,
            duration: 0.4,
        },
        '-=0.2'
    );

    return tl;
};

/**
 * PHASE 2: Scroll Zoom Animation
 * Building scales up as user scrolls
 */
export const createScrollZoomAnimation = () => {
    const isMobile = window.innerWidth < 768;

    // Building container zoom effect
    gsap.to('.building-container', {
        scale: isMobile ? 1.3 : 1.5,
        y: -80,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: '+=150%',
            scrub: 0.5,
            pin: true,
        },
    });

    // Background gradient transition
    gsap.to('.hero-section', {
        background: 'linear-gradient(180deg, #fffcf7 0%, #e5f0d0 100%)',
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: '+=150%',
            scrub: 0.5,
        },
    });

    // Fade out hero text
    gsap.to('.hero-content', {
        opacity: 0,
        y: -50,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: '+=80%',
            scrub: 0.5,
        },
    });
};

/**
 * PHASE 3: Transition to Features
 * Building dissolves, cards appear
 */
export const createFeatureTransition = () => {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: '+=150%',
            scrub: 0.5,
        },
    });

    // Building soft exit (at 90% scroll)
    tl.to('.building-container', {
        opacity: 0,
        scale: 2,
        duration: 0.4,
    }, 0.9);

    return tl;
};

/**
 * Cleanup function for ScrollTrigger instances
 */
export const cleanupScrollTriggers = () => {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
};

/**
 * Check if user prefers reduced motion
 */
export const prefersReducedMotion = (): boolean => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};
