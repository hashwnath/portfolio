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
            { id: 'thinknet', name: 'KnowledgeMCP' },
            { id: 'bash', name: 'ThinkNet' },
            { id: 'mmtab', name: 'OSS' },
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
            return ['thinknet', 'bash', 'mmtab'].includes(currentSection.id);
        }
        return currentSection.id === id;
    };

    return (
        <>
            {/* Burger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`
                    fixed top-6 right-6 md:top-8 md:right-10 z-[60] 
                    w-12 h-12 rounded-2xl
                    backdrop-blur-xl
                    flex items-center justify-center 
                    transition-all duration-300 ease-out
                    group
                    ${isOpen
                        ? 'bg-purple-500/10 border border-purple-500/30 shadow-lg shadow-purple-500/10'
                        : 'bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.05] hover:border-white/10'
                    }
                `}
                aria-label="Toggle navigation menu"
            >
                <div className="relative w-5 h-5 flex flex-col items-center justify-center">
                    <span className={`
                        absolute w-5 h-[1.5px] rounded-full transition-all duration-300 ease-out
                        ${isOpen ? 'bg-purple-400 rotate-45' : 'bg-white/70 -translate-y-1.5 group-hover:bg-white'}
                    `} />
                    <span className={`
                        absolute w-5 h-[1.5px] rounded-full transition-all duration-300
                        ${isOpen ? 'opacity-0 scale-0' : 'bg-white/70 group-hover:bg-white'}
                    `} />
                    <span className={`
                        absolute w-5 h-[1.5px] rounded-full transition-all duration-300 ease-out
                        ${isOpen ? 'bg-purple-400 -rotate-45' : 'bg-white/70 translate-y-1.5 group-hover:bg-white'}
                    `} />
                </div>
            </button>

            {/* Backdrop */}
            <div
                className={`
                    fixed inset-0 z-[55] 
                    bg-black/60 backdrop-blur-xl
                    transition-all duration-500 ease-out
                    ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}
                `}
                onClick={() => setIsOpen(false)}
            />

            {/* Slide-out Panel */}
            <nav
                className={`
                    fixed top-0 right-0 z-[58] 
                    h-full w-80
                    bg-gradient-to-bl from-[#0f0f14] via-[#0a0a0f] to-[#0d0a15]
                    backdrop-blur-2xl
                    border-l border-white/[0.04]
                    transform transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                    ${isOpen ? 'translate-x-0' : 'translate-x-full'}
                `}
                style={{
                    boxShadow: isOpen ? '-20px 0 60px rgba(0,0,0,0.5)' : 'none'
                }}
            >
                <div className="flex flex-col h-full pt-24 pb-8 px-6">
                    {/* Brand */}
                    <div className="px-2 mb-8">
                        <div className="flex items-center gap-4">
                            <div className="
                                w-12 h-12 rounded-2xl 
                                bg-gradient-to-br from-purple-500 via-violet-500 to-fuchsia-500
                                flex items-center justify-center
                                shadow-lg shadow-purple-500/20
                            ">
                                <span className="text-white font-bold text-sm tracking-tight">HS</span>
                            </div>
                            <div>
                                <p className="text-white font-medium text-sm tracking-tight">Hashwanth S.</p>
                                <p className="text-white/40 text-xs font-light">Software Engineer</p>
                            </div>
                        </div>
                    </div>

                    {/* Subtle Divider */}
                    <div className="h-px bg-gradient-to-r from-transparent via-white/[0.06] to-transparent mb-6" />

                    {/* Navigation */}
                    <div className="flex-1 space-y-1 overflow-y-auto pr-2">
                        {navStructure.map((item) => (
                            <div key={item.id}>
                                {item.isGroup ? (
                                    <>
                                        <button
                                            onClick={() => setProjectsExpanded(!projectsExpanded)}
                                            className={`
                                                w-full flex items-center gap-3 px-4 py-3 rounded-xl
                                                transition-all duration-200 ease-out
                                                ${isActiveSection(item.id)
                                                    ? 'bg-purple-500/10 text-white'
                                                    : 'text-white/50 hover:text-white/80 hover:bg-white/[0.03]'
                                                }
                                            `}
                                        >
                                            <span className={`transition-colors ${isActiveSection(item.id) ? 'text-purple-400' : 'text-white/30'}`}>
                                                {item.icon}
                                            </span>
                                            <span className="font-medium text-sm flex-1 text-left tracking-tight">{item.name}</span>
                                            <svg
                                                className={`w-4 h-4 transition-transform duration-300 ${projectsExpanded ? 'rotate-180' : ''}`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </button>

                                        <div className={`
                                            overflow-hidden transition-all duration-300 ease-out
                                            ${projectsExpanded ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}
                                        `}>
                                            <div className="pl-5 py-2 space-y-1">
                                                {item.children?.map((child) => (
                                                    <button
                                                        key={child.id}
                                                        onClick={() => scrollToSection(child.id)}
                                                        className={`
                                                            w-full flex items-center gap-3 px-4 py-2.5 rounded-lg
                                                            transition-all duration-200
                                                            ${currentSection.id === child.id
                                                                ? 'bg-purple-500/15 text-white'
                                                                : 'text-white/40 hover:text-white/70 hover:bg-white/[0.02]'
                                                            }
                                                        `}
                                                    >
                                                        <span className={`
                                                            w-1.5 h-1.5 rounded-full transition-colors
                                                            ${currentSection.id === child.id
                                                                ? 'bg-gradient-to-r from-purple-400 to-pink-400'
                                                                : 'bg-white/20'
                                                            }
                                                        `} />
                                                        <span className="text-sm tracking-tight">{child.name}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <button
                                        onClick={() => scrollToSection(item.id)}
                                        className={`
                                            w-full flex items-center gap-3 px-4 py-3 rounded-xl
                                            transition-all duration-200 ease-out
                                            ${isActiveSection(item.id)
                                                ? 'bg-purple-500/10 text-white'
                                                : 'text-white/50 hover:text-white/80 hover:bg-white/[0.03]'
                                            }
                                        `}
                                    >
                                        <span className={`transition-colors ${isActiveSection(item.id) ? 'text-purple-400' : 'text-white/30'}`}>
                                            {item.icon}
                                        </span>
                                        <span className="font-medium text-sm tracking-tight">{item.name}</span>
                                        {isActiveSection(item.id) && (
                                            <span className="ml-auto w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-400" />
                                        )}
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Footer */}
                    <div className="pt-6 border-t border-white/[0.04]">
                        <a
                            href="mailto:hashwanth@outlook.com"
                            className="
                                flex items-center gap-3 px-4 py-3 rounded-xl
                                text-white/40 hover:text-white/70 hover:bg-white/[0.03]
                                transition-all duration-200
                            "
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span className="text-sm tracking-tight">Get in Touch</span>
                        </a>
                    </div>
                </div>
            </nav>
        </>
    );
}
