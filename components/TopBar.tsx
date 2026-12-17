'use client';

import { GitHubIcon, LinkedInIcon, EmailIcon } from './OverlayText';

const LINKS = {
    email: 'hashwanth@outlook.com',
    linkedin: 'https://linkedin.com/in/sutharapuhashwanth',
    github: 'https://github.com/hashwnath',
    resume: '/Hashwanth_Sutharapu_Resume.pdf',
};

export default function TopBar() {
    return (
        <div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4 pointer-events-none">
            {/* Left: section counter handled by SectionLabel */}
            <div />

            {/* Right: persistent contact links — mr-16 clears the burger menu */}
            <div className="flex items-center gap-4 pointer-events-auto mr-16">
                <a
                    href={LINKS.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono tracking-wider uppercase text-white/50 hover:text-white transition-colors border border-white/15 px-3 py-1.5 rounded-full hover:border-white/30"
                    style={{ textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}
                >
                    Resume
                </a>
                <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
                    <GitHubIcon />
                </a>
                <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
                    <LinkedInIcon />
                </a>
                <a href={`mailto:${LINKS.email}`} className="text-white/40 hover:text-white transition-colors" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
                    <EmailIcon />
                </a>
            </div>
        </div>
    );
}
