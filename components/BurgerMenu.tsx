'use client';

import { useState, type ReactNode } from 'react';
import { SECTIONS, SectionConfig } from '@/hooks/useScrollSequence';

interface BurgerMenuProps {
    currentSection: SectionConfig;
}

interface NavItem {
    id: string;
    name: string;
    icon: ReactNode;
    isGroup?: boolean;
    children?: { id: string; name: string }[];
}

const navStructure: NavItem[] = [
    {
        id: 'hero',
        name: 'Home',
        icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
    },
    {
        id: 'about',
        name: 'About',
        icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
    },
    {
        id: 'experience',
        name: 'Experience',
        icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    },
    {
        id: 'projects',
        name: 'Projects',
        icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>,
        isGroup: true,
        children: [
            { id: 'asusim', name: 'ASU Simulator' },
            { id: 'thinknet', name: 'ThinkNet' },
            { id: 'bash', name: 'Open Source' },
            { id: 'mmtab', name: 'KnowledgeMCP' },
        ],
    },
    {
        id: 'skills',
        name: 'Skills',
        icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
    },
    {
        id: 'education',
        name: 'Education',
        icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>,
    },
];

export default function BurgerMenu({ currentSection }: BurgerMenuProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [projectsExpanded, setProjectsExpanded] = useState(true);

    const scrollToSection = (sectionId: string) => {
        const section = SECTIONS.find(s => s.id === sectionId);
        if (section) {
            const targetProgress = section.startProgress + 0.01;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            window.scrollTo({ top: targetProgress * docHeight, behavior: 'smooth' });
        }
        setIsOpen(false);
    };

    const isActiveSection = (id: string) => {
        if (id === 'projects') {
            return ['asusim', 'thinknet', 'bash', 'mmtab'].includes(currentSection.id);
        }
        return currentSection.id === id;
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`
                    fixed top-6 right-6 md:top-8 md:right-10 z-[60]
                    w-11 h-11 rounded-xl
                    backdrop-blur-lg
                    flex items-center justify-center
                    transition-all duration-200
                    ${isOpen
                        ? 'bg-white/10 border border-white/15'
                        : 'bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08]'
                    }
                `}
                aria-label="Toggle navigation menu"
            >
                <div className="relative w-4 h-4 flex flex-col items-center justify-center">
                    <span className={`absolute w-4 h-[1.5px] rounded-full transition-all duration-200 ${isOpen ? 'bg-white/80 rotate-45' : 'bg-white/60 -translate-y-1.5'}`} />
                    <span className={`absolute w-4 h-[1.5px] rounded-full transition-all duration-200 ${isOpen ? 'opacity-0' : 'bg-white/60'}`} />
                    <span className={`absolute w-4 h-[1.5px] rounded-full transition-all duration-200 ${isOpen ? 'bg-white/80 -rotate-45' : 'bg-white/60 translate-y-1.5'}`} />
                </div>
            </button>

            <div
                className={`fixed inset-0 z-[55] bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={() => setIsOpen(false)}
            />

            <nav
                className={`
                    fixed top-0 right-0 z-[58] h-full w-72
                    bg-[#0a0a0c] border-l border-white/[0.06]
                    transform transition-transform duration-300 ease-out
                    ${isOpen ? 'translate-x-0' : 'translate-x-full'}
                `}
            >
                <div className="flex flex-col h-full pt-24 pb-8 px-5">
                    <div className="px-2 mb-6">
                        <p className="text-white font-medium text-sm">Hashwanth S.</p>
                        <p className="text-white/35 text-xs">Software Engineer</p>
                    </div>

                    <div className="h-px bg-white/[0.06] mb-5" />

                    <div className="flex-1 space-y-0.5 overflow-y-auto">
                        {navStructure.map((item) => (
                            <div key={item.id}>
                                {item.isGroup ? (
                                    <>
                                        <button
                                            onClick={() => setProjectsExpanded(!projectsExpanded)}
                                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors duration-150
                                                ${isActiveSection(item.id) ? 'bg-white/[0.06] text-white' : 'text-white/45 hover:text-white/70 hover:bg-white/[0.03]'}`}
                                        >
                                            <span className={isActiveSection(item.id) ? 'text-white/60' : 'text-white/25'}>{item.icon}</span>
                                            <span className="text-sm flex-1 text-left">{item.name}</span>
                                            <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${projectsExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>
                                        <div className={`overflow-hidden transition-all duration-200 ${projectsExpanded ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                                            <div className="pl-5 py-1 space-y-0.5">
                                                {item.children?.map((child) => (
                                                    <button
                                                        key={child.id}
                                                        onClick={() => scrollToSection(child.id)}
                                                        className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-colors duration-150
                                                            ${currentSection.id === child.id ? 'bg-white/[0.06] text-white' : 'text-white/35 hover:text-white/60 hover:bg-white/[0.03]'}`}
                                                    >
                                                        <span className={`w-1 h-1 rounded-full ${currentSection.id === child.id ? 'bg-white' : 'bg-white/20'}`} />
                                                        <span className="text-sm">{child.name}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <button
                                        onClick={() => scrollToSection(item.id)}
                                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors duration-150
                                            ${isActiveSection(item.id) ? 'bg-white/[0.06] text-white' : 'text-white/45 hover:text-white/70 hover:bg-white/[0.03]'}`}
                                    >
                                        <span className={isActiveSection(item.id) ? 'text-white/60' : 'text-white/25'}>{item.icon}</span>
                                        <span className="text-sm">{item.name}</span>
                                        {isActiveSection(item.id) && <span className="ml-auto w-1 h-1 rounded-full bg-white" />}
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    <div className="pt-5 border-t border-white/[0.06]">
                        <a href="mailto:hashwanth@outlook.com" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-white/35 hover:text-white/60 hover:bg-white/[0.03] transition-colors duration-150">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span className="text-sm">Get in touch</span>
                        </a>
                    </div>
                </div>
            </nav>
        </>
    );
}
