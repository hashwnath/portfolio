'use client';

interface LoadingScreenProps {
    progress: number;
}

export default function LoadingScreen({ progress }: LoadingScreenProps) {
    const percentage = Math.round(progress * 100);

    return (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black">
            <div className="flex flex-col items-center gap-6">
                <span className="font-mono text-3xl font-bold text-white tabular-nums">
                    {percentage}%
                </span>
                <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-white/70 rounded-full transition-all duration-200"
                        style={{ width: `${percentage}%` }}
                    />
                </div>
            </div>
        </div>
    );
}
