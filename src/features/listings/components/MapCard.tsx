import React, { useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';

interface Location {
    id: number;
    name: string;
    lat: number;
    lng: number;
    price: string;
    safety: number;
}

const mockLocations: Location[] = [
    { id: 1, name: 'Green Valley Hostel', lat: 28.6, lng: 77.2, price: '₹8,000/mo', safety: 98 },
    { id: 2, name: 'Campus Heights', lat: 28.62, lng: 77.22, price: '₹12,000/mo', safety: 95 },
    { id: 3, name: 'Student Haven', lat: 28.58, lng: 77.18, price: '₹10,000/mo', safety: 92 },
];

const MapCard: React.FC = () => {
    const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-accentBlue/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-accentBlue" />
                </div>
                <div>
                    <h3 className="text-2xl font-playfair font-bold text-neutralDark">
                        Discover Locations
                    </h3>
                    <p className="text-sm text-neutralDark/60">Find verified stays near you</p>
                </div>
            </div>

            {/* Mock Map Visual */}
            <div className="relative flex-1 bg-gradient-to-br from-secondaryGreen to-primaryGreen/30 rounded-2xl overflow-hidden min-h-[300px]">
                {/* Grid pattern for map feel */}
                <div className="absolute inset-0 opacity-10">
                    <div className="grid grid-cols-8 grid-rows-8 h-full">
                        {Array.from({ length: 64 }).map((_, i) => (
                            <div key={i} className="border border-neutralDark/20" />
                        ))}
                    </div>
                </div>

                {/* Location Pins */}
                {mockLocations.map((location, index) => (
                    <button
                        key={location.id}
                        onClick={() => setSelectedLocation(location)}
                        className="absolute w-10 h-10 -translate-x-1/2 -translate-y-1/2 interactive group"
                        style={{
                            left: `${30 + index * 20}%`,
                            top: `${40 + index * 10}%`,
                        }}
                    >
                        <div className="relative">
                            {/* Pin */}
                            <div className="w-10 h-10 bg-accentBlue rounded-full shadow-lg flex items-center justify-center transform group-hover:scale-125 transition-transform">
                                <MapPin className="w-5 h-5 text-white" />
                            </div>
                            {/* Pulse effect */}
                            <div className="absolute inset-0 bg-accentBlue rounded-full animate-ping opacity-20" />
                        </div>
                    </button>
                ))}

                {/* Location Info Popup */}
                {selectedLocation && (
                    <div className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl p-4 shadow-premium-lg animate-fade-in-up">
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <h4 className="font-semibold text-neutralDark mb-1">
                                    {selectedLocation.name}
                                </h4>
                                <p className="text-sm text-primaryGreen font-medium mb-2">
                                    {selectedLocation.price}
                                </p>
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-1">
                                        <div className="w-2 h-2 rounded-full bg-green-500" />
                                        <span className="text-xs text-neutralDark/60">
                                            {selectedLocation.safety}% Safe
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <button className="w-8 h-8 rounded-full bg-accentBlue/10 flex items-center justify-center interactive">
                                <Navigation className="w-4 h-4 text-accentBlue" />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MapCard;
