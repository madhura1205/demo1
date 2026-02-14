import React, { useEffect, useRef } from 'react';
import { useSelectedWingStore, useWingActions } from '@/store/useSelectedWingStore';
import gsap from 'gsap';
import { X, MapPin, Shield, Users, ArrowRight } from 'lucide-react';

// Mock Data for each Wing
const wingData: Record<string, any> = {
    'wing-a': {
        name: 'Sunrise Residency',
        description: 'Premium student living with morning sunlight and garden views.',
        price: '₹12,000/mo',
        amenities: ['AC', 'WiFi', 'Gym', 'Meals'],
        safetyScore: 98,
        image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=600',
    },
    'wing-b': {
        name: 'Green Valley PG',
        description: 'Eco-friendly housing surrounded by lush greenery and quiet study zones.',
        price: '₹8,500/mo',
        amenities: ['WiFi', 'Library', 'Garden'],
        safetyScore: 95,
        image: 'https://images.unsplash.com/photo-1596276020587-8044fe049813?auto=format&fit=crop&q=80&w=600',
    },
    'wing-c': {
        name: 'Scholar\'s Haven',
        description: 'Dedicated to serious students with 24/7 library access and silence zones.',
        price: '₹10,000/mo',
        amenities: ['Library', 'WiFi', 'Backup Power'],
        safetyScore: 99,
        image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=600',
    },
    'wing-d': {
        name: 'Tech Hub Hostel',
        description: 'Modern amenities with high-speed internet and co-working spaces.',
        price: '₹15,000/mo',
        amenities: ['Hi-Speed WiFi', 'Co-working', 'Gaming Zone', 'AC'],
        safetyScore: 97,
        image: 'https://images.unsplash.com/photo-1522771753062-588773b4385e?auto=format&fit=crop&q=80&w=600',
    },
};

const ListingPanel: React.FC = () => {
    const selectedWingId = useSelectedWingStore((state) => state.selectedWingId);
    const { selectWing } = useWingActions();
    const panelRef = useRef<HTMLDivElement>(null);

    const wing = selectedWingId ? wingData[selectedWingId] : null;

    useEffect(() => {
        if (selectedWingId && panelRef.current) {
            // Slide In
            gsap.fromTo(panelRef.current,
                { x: -50, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out' }
            );
        }
    }, [selectedWingId]);

    if (!selectedWingId || !wing) return null;

    return (
        <div
            ref={panelRef}
            className="group relative bg-white/95 backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white/50 h-auto max-h-[85vh] overflow-y-auto w-full max-w-md pointer-events-auto"
        >
            {/* Close Button */}
            <button
                onClick={() => selectWing(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-neutral-100 transition-colors"
            >
                <X className="w-5 h-5 text-neutral-500" />
            </button>

            {/* Image */}
            <div className="rounded-2xl overflow-hidden mb-6 h-48 w-full shadow-inner relative">
                <img src={wing.image} alt={wing.name} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-green-700 shadow-sm">
                    Verified
                </div>
            </div>

            {/* Header */}
            <div className="mb-4">
                <h2 className="text-3xl font-playfair font-bold text-neutral-900 mb-1 leading-tight">
                    {wing.name}
                </h2>
                <div className="flex items-center gap-1 text-neutral-500 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>North Campus, Block A</span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-[#e5f0d0]/50 p-3 rounded-2xl border border-[#e5f0d0]">
                    <div className="flex items-center gap-2 mb-1">
                        <Shield className="w-4 h-4 text-green-700" />
                        <span className="text-xs font-semibold text-green-800">Safety Score</span>
                    </div>
                    <span className="text-2xl font-bold text-green-900">{wing.safetyScore}%</span>
                </div>
                <div className="bg-blue-50/50 p-3 rounded-2xl border border-blue-100">
                    <div className="flex items-center gap-2 mb-1">
                        <Users className="w-4 h-4 text-blue-700" />
                        <span className="text-xs font-semibold text-blue-800">Occupancy</span>
                    </div>
                    <span className="text-2xl font-bold text-blue-900">85%</span>
                </div>
            </div>

            {/* Description */}
            <p className="text-neutral-600 leading-relaxed mb-6 font-inter text-sm">
                {wing.description}
            </p>

            {/* Amenities */}
            <div className="mb-8">
                <h3 className="text-sm font-semibold text-neutral-900 uppercase tracking-wider mb-3">Amenities</h3>
                <div className="flex flex-wrap gap-2">
                    {wing.amenities.map((item: string) => (
                        <span key={item} className="px-3 py-1 bg-neutral-100 text-neutral-600 rounded-full text-xs font-medium border border-neutral-200">
                            {item}
                        </span>
                    ))}
                </div>
            </div>

            {/* Footer / CTA */}
            <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
                <div>
                    <span className="block text-xs text-neutral-500">Rent starts at</span>
                    <span className="text-xl font-bold text-neutral-900 font-playfair">{wing.price}</span>
                </div>
                <button className="bg-[#2c2c2c] text-white px-6 py-3 rounded-full font-medium text-sm flex items-center gap-2 hover:bg-black transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 active:translate-y-0">
                    View Details <ArrowRight className="w-4 h-4" />
                </button>
            </div>
        </div>
    );
};

export default ListingPanel;
