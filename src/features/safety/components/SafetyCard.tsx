import React, { useEffect, useState } from 'react';
import { Shield, Camera, Users, Lock } from 'lucide-react';

const SafetyCard: React.FC = () => {
    const [score, setScore] = useState(0);
    const targetScore = 98;

    useEffect(() => {
        // Animated counter on mount
        const duration = 2000; // 2 seconds
        const steps = 60;
        const increment = targetScore / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= targetScore) {
                setScore(targetScore);
                clearInterval(timer);
            } else {
                setScore(Math.floor(current));
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, []);

    const features = [
        { icon: Camera, label: '24/7 CCTV', status: 'Active' },
        { icon: Users, label: 'Security Guard', status: 'On Duty' },
        { icon: Lock, label: 'Biometric Access', status: 'Enabled' },
    ];

    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-green-100 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                    <h3 className="text-2xl font-playfair font-bold text-neutralDark">
                        Safety Score
                    </h3>
                    <p className="text-sm text-neutralDark/60">Verified security features</p>
                </div>
            </div>

            {/* Circular Progress */}
            <div className="flex-1 flex items-center justify-center mb-8">
                <div className="relative w-48 h-48">
                    {/* Background circle */}
                    <svg className="w-full h-full transform -rotate-90">
                        <circle
                            cx="96"
                            cy="96"
                            r="88"
                            stroke="#e5f0d0"
                            strokeWidth="12"
                            fill="none"
                        />
                        {/* Progress circle */}
                        <circle
                            cx="96"
                            cy="96"
                            r="88"
                            stroke="url(#gradient)"
                            strokeWidth="12"
                            fill="none"
                            strokeLinecap="round"
                            strokeDasharray={`${2 * Math.PI * 88}`}
                            strokeDashoffset={`${2 * Math.PI * 88 * (1 - score / 100)}`}
                            className="transition-all duration-1000 ease-out"
                        />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#c3d8b9" />
                                <stop offset="100%" stopColor="#a1b5d8" />
                            </linearGradient>
                        </defs>
                    </svg>

                    {/* Score Text */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <div className="text-5xl font-playfair font-bold text-neutralDark">
                            {score}%
                        </div>
                        <div className="text-sm text-neutralDark/60 mt-1">Safe</div>
                    </div>
                </div>
            </div>

            {/* Features List */}
            <div className="space-y-3">
                {features.map((feature, index) => (
                    <div
                        key={index}
                        className="flex items-center justify-between p-4 bg-gradient-to-r from-secondaryGreen/30 to-transparent rounded-2xl"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center">
                                <feature.icon className="w-5 h-5 text-primaryGreen" />
                            </div>
                            <span className="font-medium text-neutralDark">{feature.label}</span>
                        </div>
                        <span className="text-sm px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                            {feature.status}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SafetyCard;
