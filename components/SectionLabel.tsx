'use client';

import { SectionConfig } from '@/hooks/useScrollSequence';

interface SectionLabelProps {
    currentSection: SectionConfig;
    sectionIndex: number;
    totalSections: number;
}

export default function SectionLabel({ sectionIndex, totalSections }: SectionLabelProps) {
    return (
        <div className="fixed top-0 left-0 z-50 pt-6 pl-6 md:pl-10 pr-20 pb-10 bg-gradient-to-b from-black/50 to-transparent">
            <p className="font-mono text-xs text-white/40 tracking-wider">
                {String(sectionIndex + 1).padStart(2, '0')} / {String(totalSections).padStart(2, '0')}
            </p>
        </div>
    );
}
