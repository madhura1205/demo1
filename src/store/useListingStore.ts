import { create } from 'zustand';

export interface Listing {
    id: string;
    name: string;
    position: [number, number, number];
    image: string;
    rent: number;
    safetyScore: number;
}

type CameraMode = 'hero' | 'focused' | 'features';

interface ListingStore {
    listings: Listing[];
    scrollProgress: number; // 0-100
    cameraMode: CameraMode;
    setScrollProgress: (progress: number) => void;
    setCameraMode: (mode: CameraMode) => void;
}

// Mock hostel data (keeping for featured listing display)
const mockListings: Listing[] = [
    {
        id: '1',
        name: 'Green Haven Hostel',
        position: [0, 1.5, -2],
        image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&h=300&fit=crop',
        rent: 8500,
        safetyScore: 9.2,
    },
    {
        id: '2',
        name: 'Campus View Residency',
        position: [-2, 1.2, -1.5],
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
        rent: 7200,
        safetyScore: 8.8,
    },
    {
        id: '3',
        name: 'Scholar\'s Den',
        position: [1.8, 1.3, -2.5],
        image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=300&fit=crop',
        rent: 9000,
        safetyScore: 9.5,
    },
];

export const useListingStore = create<ListingStore>((set) => ({
    listings: mockListings,
    scrollProgress: 0,
    cameraMode: 'hero',
    setScrollProgress: (progress) => {
        set({ scrollProgress: progress });
        // Update camera mode based on scroll progress
        if (progress < 30) {
            set({ cameraMode: 'hero' });
        } else if (progress < 70) {
            set({ cameraMode: 'focused' });
        } else {
            set({ cameraMode: 'features' });
        }
    },
    setCameraMode: (mode) => set({ cameraMode: mode }),
}));
