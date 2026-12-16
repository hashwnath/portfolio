'use client';

export default function ScrollIndicator() {
    return (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-3">
            {/* Animated mouse icon */}
            <div className="relative w-6 h-10 rounded-full border border-white/20 flex justify-center">
                <div className="w-1 h-2.5 bg-white/40 rounded-full mt-2 animate-[bounce_1.5s_ease-in-out_infinite]" />
            </div>

            <span className="text-white/30 text-[10px] font-medium tracking-[0.2em] uppercase">
                Scroll
            </span>
        </div>
    );
}
