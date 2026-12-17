'use client';

import { useState, useEffect, useRef } from 'react';

export const FRAMES_PER_SECTION = 40;
export const TOTAL_SECTIONS = 9;
export const TOTAL_FRAMES = FRAMES_PER_SECTION * TOTAL_SECTIONS;

export interface SectionConfig {
    id: string;
    name: string;
    folder: string;
    startProgress: number;
    endProgress: number;
    frameCount: number;
}

// 9 Sections mapped to 8 frame folders
const SECTION_STEP = 1 / TOTAL_SECTIONS;
export const SECTIONS: SectionConfig[] = [
    { id: 'hero', name: 'Home', folder: 'A_hero', startProgress: 0, endProgress: SECTION_STEP, frameCount: 40 },
    { id: 'about', name: 'About', folder: 'G_avatar', startProgress: SECTION_STEP, endProgress: SECTION_STEP * 2, frameCount: 40 },
    { id: 'experience', name: 'Experience', folder: 'B_experience', startProgress: SECTION_STEP * 2, endProgress: SECTION_STEP * 3, frameCount: 40 },
    { id: 'asusim', name: 'ASU Simulator', folder: 'H_asusim', startProgress: SECTION_STEP * 3, endProgress: SECTION_STEP * 4, frameCount: 40 },
    { id: 'thinknet', name: 'ThinkNet', folder: 'C_thinknet', startProgress: SECTION_STEP * 4, endProgress: SECTION_STEP * 5, frameCount: 40 },
    { id: 'bash', name: 'Open Source', folder: 'D_bash', startProgress: SECTION_STEP * 5, endProgress: SECTION_STEP * 6, frameCount: 40 },
    { id: 'mmtab', name: 'KnowledgeMCP', folder: 'A_hero', startProgress: SECTION_STEP * 6, endProgress: SECTION_STEP * 7, frameCount: 40 },
    { id: 'skills', name: 'Skills', folder: 'F_skills', startProgress: SECTION_STEP * 7, endProgress: SECTION_STEP * 8, frameCount: 40 },
    { id: 'education', name: 'Contact', folder: 'E_mmtab', startProgress: SECTION_STEP * 8, endProgress: 1.0, frameCount: 40 },
];

export function getFramePath(folder: string, frameIndex: number): string {
    const paddedIndex = String(frameIndex + 1).padStart(3, '0');
    return `/frames/${folder}/ezgif-frame-${paddedIndex}.jpg`;
}

export function getCurrentSection(progress: number): SectionConfig {
    for (const section of SECTIONS) {
        if (progress >= section.startProgress && progress < section.endProgress) {
            return section;
        }
    }
    return SECTIONS[SECTIONS.length - 1];
}

export function getSectionIndex(sectionId: string): number {
    return SECTIONS.findIndex(s => s.id === sectionId);
}

export function getSectionProgress(globalProgress: number, section: SectionConfig): number {
    const sectionRange = section.endProgress - section.startProgress;
    const localProgress = (globalProgress - section.startProgress) / sectionRange;
    return Math.max(0, Math.min(1, localProgress));
}

export function getFrameIndex(globalProgress: number): { section: SectionConfig; frameIndex: number } {
    const section = getCurrentSection(globalProgress);
    const sectionProgress = getSectionProgress(globalProgress, section);
    const frameIndex = Math.min(
        Math.floor(sectionProgress * section.frameCount),
        section.frameCount - 1
    );
    return { section, frameIndex };
}

export function useScrollSequence() {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [currentSection, setCurrentSection] = useState<SectionConfig>(SECTIONS[0]);
    const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
    const [sectionIndex, setSectionIndex] = useState(0);
    const rafRef = useRef<number | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            if (rafRef.current) {
                cancelAnimationFrame(rafRef.current);
            }

            rafRef.current = requestAnimationFrame(() => {
                const scrollTop = window.scrollY;
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const progress = Math.min(scrollTop / docHeight, 1);

                setScrollProgress(progress);

                const { section, frameIndex } = getFrameIndex(progress);
                setCurrentSection(section);
                setCurrentFrameIndex(frameIndex);
                setSectionIndex(getSectionIndex(section.id));
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
            if (rafRef.current) {
                cancelAnimationFrame(rafRef.current);
            }
        };
    }, []);

    return {
        scrollProgress,
        currentSection,
        currentFrameIndex,
        sectionIndex,
        totalSections: TOTAL_SECTIONS,
    };
}
