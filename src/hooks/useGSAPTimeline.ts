import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface UseGSAPTimelineOptions {
    onComplete?: () => void;
}

export const useGSAPTimeline = (options?: UseGSAPTimelineOptions) => {
    const timelineRef = useRef<gsap.core.Timeline | null>(null);

    useEffect(() => {
        timelineRef.current = gsap.timeline({
            onComplete: options?.onComplete,
        });

        return () => {
            timelineRef.current?.kill();
        };
    }, [options?.onComplete]);

    return timelineRef.current;
};
