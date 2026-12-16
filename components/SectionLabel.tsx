'use client';

import { SectionConfig } from '@/hooks/useScrollSequence';

interface SectionLabelProps {
    currentSection: SectionConfig;
    sectionIndex: number;
    totalSections: number;
}

const sectionLabels: Record<string, { label: string; gradient: string }> = {
    hero: { label: 'HOME', gradient: 'from-purple-400 via-pink-400 to-rose-400' },
    about: { label: 'ABOUT', gradient: 'from-blue-400 via-cyan-400 to-teal-400' },
    experience: { label: 'EXPERIENCE', gradient: 'from-emerald-400 via-green-400 to-lime-400' },
    thinknet: { label: 'THINKNET', gradient: 'from-amber-400 via-orange-400 to-red-400' },
    bash: { label: 'BASH AGENT', gradient: 'from-lime-400 via-emerald-400 to-teal-400' },
    mmtab: { label: 'MMTAB', gradient: 'from-cyan-400 via-blue-400 to-indigo-400' },
    skills: { label: 'SKILLS', gradient: 'from-violet-400 via-purple-400 to-fuchsia-400' },
    education: { label: 'EDUCATION', gradient: 'from-rose-400 via-pink-400 to-fuchsia-400' },
    contact: { label: 'CONTACT', gradient: 'from-amber-400 via-yellow-400 to-lime-400' },
};

export default function SectionLabel({ currentSection, sectionIndex, totalSections }: SectionLabelProps) {
    const config = sectionLabels[currentSection.id] || { label: 'SECTION', gradient: 'from-white to-gray-400' };

    return (
        <div className="fixed top-6 left-6 md:top-8 md:left-10 z-50">
            {/* Modern minimal container */}
            <div className="flex flex-col gap-2">
                {/* Section Number - large and bold */}
                <div className="flex items-baseline gap-2">
                    <span className={`
                        font-display text-5xl md:text-6xl font-bold
                        bg-gradient-to-r ${config.gradient}
                        bg-clip-text text-transparent
                        tracking-tighter
                    `}>
                        {String(sectionIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="text-white/20 text-lg font-light tracking-tight">
                        / {String(totalSections).padStart(2, '0')}
                    </span>
                </div>

                {/* Section Label - subtle */}
                <div className="flex items-center gap-3 pl-1">
                    <div className={`h-[2px] w-5 rounded-full bg-gradient-to-r ${config.gradient}`} />
                    <span className="text-[10px] md:text-xs font-medium tracking-[0.25em] text-white/40 uppercase">
                        {config.label}
                    </span>
                </div>
            </div>
        </div>
    );
}
