import React, { useState } from 'react';
import { Heart, X, Coffee, Moon, Sparkles, Users } from 'lucide-react';

interface Roommate {
    id: number;
    name: string;
    age: number;
    course: string;
    habits: string[];
    image: string;
}

const mockRoommates: Roommate[] = [
    {
        id: 1,
        name: 'Priya Sharma',
        age: 21,
        course: 'Computer Science',
        habits: ['Early Riser', 'Clean', 'Social'],
        image: '👩‍💻',
    },
    {
        id: 2,
        name: 'Rahul Kumar',
        age: 22,
        course: 'Business',
        habits: ['Night Owl', 'Quiet', 'Studious'],
        image: '👨‍💼',
    },
    {
        id: 3,
        name: 'Ananya Patel',
        age: 20,
        course: 'Design',
        habits: ['Social', 'Creative', 'Clean'],
        image: '👩‍🎨',
    },
];

const habitIcons: Record<string, React.ReactNode> = {
    'Early Riser': <Coffee className="w-3 h-3" />,
    'Night Owl': <Moon className="w-3 h-3" />,
    'Clean': <Sparkles className="w-3 h-3" />,
    'Social': <Users className="w-3 h-3" />,
    'Quiet': <Moon className="w-3 h-3" />,
    'Studious': <Coffee className="w-3 h-3" />,
    'Creative': <Sparkles className="w-3 h-3" />,
};

const RoommateCard: React.FC = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);

    const currentRoommate = mockRoommates[currentIndex];

    const handleSwipe = (direction: 'left' | 'right') => {
        setSwipeDirection(direction);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % mockRoommates.length);
            setSwipeDirection(null);
        }, 300);
    };

    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-primaryGreen/20 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primaryGreen" />
                </div>
                <div>
                    <h3 className="text-2xl font-playfair font-bold text-neutralDark">
                        Find Roommates
                    </h3>
                    <p className="text-sm text-neutralDark/60">Match with compatible students</p>
                </div>
            </div>

            {/* Swipe Card */}
            <div className="relative flex-1 flex items-center justify-center min-h-[350px]">
                <div
                    className={cn(
                        'relative w-full max-w-sm bg-gradient-to-br from-white to-secondaryGreen/20',
                        'rounded-3xl p-8 shadow-premium border border-primaryGreen/20',
                        'transition-all duration-300',
                        swipeDirection === 'left' && '-translate-x-full opacity-0 rotate-12',
                        swipeDirection === 'right' && 'translate-x-full opacity-0 -rotate-12'
                    )}
                >
                    {/* Profile Image */}
                    <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-primaryGreen to-accentBlue rounded-full flex items-center justify-center text-6xl shadow-lg">
                        {currentRoommate.image}
                    </div>

                    {/* Info */}
                    <div className="text-center mb-6">
                        <h4 className="text-2xl font-playfair font-bold text-neutralDark mb-1">
                            {currentRoommate.name}
                        </h4>
                        <p className="text-neutralDark/60 mb-1">
                            {currentRoommate.age} • {currentRoommate.course}
                        </p>
                    </div>

                    {/* Habits */}
                    <div className="flex flex-wrap gap-2 justify-center mb-8">
                        {currentRoommate.habits.map((habit) => (
                            <div
                                key={habit}
                                className="px-4 py-2 bg-primaryGreen/20 rounded-full flex items-center gap-2"
                            >
                                {habitIcons[habit]}
                                <span className="text-sm font-medium text-neutralDark">{habit}</span>
                            </div>
                        ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 justify-center">
                        <button
                            onClick={() => handleSwipe('left')}
                            className="w-16 h-16 rounded-full bg-red-50 hover:bg-red-100 flex items-center justify-center interactive shadow-lg"
                        >
                            <X className="w-8 h-8 text-red-500" />
                        </button>
                        <button
                            onClick={() => handleSwipe('right')}
                            className="w-16 h-16 rounded-full bg-green-50 hover:bg-green-100 flex items-center justify-center interactive shadow-lg"
                        >
                            <Heart className="w-8 h-8 text-green-500" />
                        </button>
                    </div>
                </div>

                {/* Next card preview */}
                <div className="absolute inset-0 -z-10 flex items-center justify-center">
                    <div className="w-full max-w-sm h-[400px] bg-white/50 rounded-3xl scale-95 blur-sm" />
                </div>
            </div>
        </div>
    );
};

// Helper function (imported from helpers)
function cn(...classes: (string | boolean | undefined)[]) {
    return classes.filter(Boolean).join(' ');
}

export default RoommateCard;
