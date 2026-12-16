'use client';

interface LoadingScreenProps {
    progress: number;
}

export default function LoadingScreen({ progress }: LoadingScreenProps) {
    const percentage = Math.round(progress * 100);

    return (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black">
            {/* Background Grid */}
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage: `
            linear-gradient(rgba(168, 85, 247, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(168, 85, 247, 0.1) 1px, transparent 1px)
          `,
                    backgroundSize: '50px 50px'
                }}
            />

            {/* Glowing Orb */}
            <div className="relative mb-12">
                <div
                    className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-600/30 to-amber-500/30 blur-xl animate-pulse"
                />
                <div
                    className="absolute inset-4 rounded-full bg-gradient-to-br from-purple-500 to-amber-400 animate-spin"
                    style={{
                        animationDuration: '3s',
                        clipPath: `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.sin(2 * Math.PI * progress)}% ${50 - 50 * Math.cos(2 * Math.PI * progress)}%)`
                    }}
                />
                <div className="absolute inset-6 rounded-full bg-black flex items-center justify-center">
                    <span className="font-mono text-2xl font-bold text-white">{percentage}%</span>
                </div>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-4xl font-bold text-white mb-4 tracking-wider">
                INITIALIZING
            </h1>

            {/* Progress Bar */}
            <div className="w-80 h-1 bg-white/10 rounded-full overflow-hidden mb-4">
                <div
                    className="h-full bg-gradient-to-r from-purple-500 to-amber-400 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                />
            </div>

            {/* Status Text */}
            <p className="font-mono text-sm text-white/50">
                Loading portfolio...
            </p>
        </div>
    );
}
