'use client';

import { ReactNode } from 'react';

type AlignmentType = 'left' | 'center' | 'right' | 'bottom-center';
type VariantType = 'default' | 'hero' | 'about' | 'experience' | 'project' | 'skills' | 'education';

interface OverlayTextProps {
    children: ReactNode;
    isVisible: boolean;
    alignment?: AlignmentType;
    variant?: VariantType;
    className?: string;
}

const alignmentClasses: Record<AlignmentType, string> = {
    left: 'left-6 md:left-12 lg:left-20 top-1/2 -translate-y-1/2 text-left max-w-lg',
    center: 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center max-w-2xl',
    right: 'right-6 md:right-12 lg:right-20 top-1/2 -translate-y-1/2 text-right max-w-lg',
    'bottom-center': 'left-1/2 bottom-12 md:bottom-20 -translate-x-1/2 text-center max-w-2xl',
};

const variantStyles: Record<VariantType, { gradient: string; accent: string; glow: string }> = {
    default: {
        gradient: 'from-white/[0.03] to-transparent',
        accent: 'via-white/10',
        glow: 'rgba(255, 255, 255, 0.05)'
    },
    hero: {
        gradient: 'from-purple-500/[0.08] via-transparent to-cyan-500/[0.05]',
        accent: 'via-purple-500/20',
        glow: 'rgba(168, 85, 247, 0.15)'
    },
    about: {
        gradient: 'from-blue-500/[0.06] to-transparent',
        accent: 'via-blue-500/15',
        glow: 'rgba(59, 130, 246, 0.1)'
    },
    experience: {
        gradient: 'from-emerald-500/[0.06] to-transparent',
        accent: 'via-emerald-500/15',
        glow: 'rgba(16, 185, 129, 0.1)'
    },
    project: {
        gradient: 'from-amber-500/[0.06] to-transparent',
        accent: 'via-amber-500/15',
        glow: 'rgba(245, 158, 11, 0.1)'
    },
    skills: {
        gradient: 'from-violet-500/[0.06] to-transparent',
        accent: 'via-violet-500/15',
        glow: 'rgba(139, 92, 246, 0.1)'
    },
    education: {
        gradient: 'from-rose-500/[0.06] to-transparent',
        accent: 'via-rose-500/15',
        glow: 'rgba(244, 63, 94, 0.1)'
    },
};

export default function OverlayText({
    children,
    isVisible,
    alignment = 'center',
    variant = 'default',
    className = ''
}: OverlayTextProps) {
    const variantStyle = variantStyles[variant];

    return (
        <div
            className={`
                fixed z-50 px-8 py-8 md:px-10 md:py-10
                transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                ${alignmentClasses[alignment]}
                ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-4 scale-[0.98] pointer-events-none'}
                ${className}
            `}
        >
            {/* Ultra-modern glass container */}
            <div
                className={`
                    relative overflow-hidden
                    rounded-3xl
                    backdrop-blur-2xl
                    bg-gradient-to-br ${variantStyle.gradient}
                    border border-white/[0.06]
                    p-8 md:p-10
                `}
                style={{
                    boxShadow: isVisible ? `
                        0 32px 64px -12px rgba(0, 0, 0, 0.5),
                        0 0 0 1px rgba(255, 255, 255, 0.03),
                        0 0 80px ${variantStyle.glow}
                    ` : 'none',
                    background: `
                        linear-gradient(135deg, rgba(15, 15, 20, 0.8) 0%, rgba(10, 10, 15, 0.9) 100%)
                    `
                }}
            >
                {/* Subtle top highlight */}
                <div
                    className="absolute inset-x-0 top-0 h-px"
                    style={{
                        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)'
                    }}
                />

                {/* Content */}
                <div className="relative z-10">
                    {children}
                </div>

                {/* Subtle noise texture */}
                <div
                    className="absolute inset-0 opacity-[0.015] pointer-events-none"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`
                    }}
                />
            </div>
        </div>
    );
}

// Modern Typography Components
export function Headline({ children, className = '' }: { children: ReactNode; className?: string }) {
    return (
        <h1 className={`
            font-display text-4xl md:text-5xl lg:text-6xl 
            font-bold tracking-tight 
            mb-5
            bg-gradient-to-br from-white via-white to-white/60
            bg-clip-text text-transparent
            ${className}
        `}>
            {children}
        </h1>
    );
}

export function Subheadline({ children, className = '' }: { children: ReactNode; className?: string }) {
    return (
        <h2 className={`
            font-display text-lg md:text-xl lg:text-2xl 
            font-normal text-white/70
            mb-4 tracking-tight
            ${className}
        `}>
            {children}
        </h2>
    );
}

export function Tagline({ children, className = '' }: { children: ReactNode; className?: string }) {
    return (
        <p className={`
            text-xs md:text-sm 
            font-medium tracking-[0.2em] uppercase
            text-transparent bg-clip-text
            bg-gradient-to-r from-purple-400 via-pink-400 to-amber-400
            ${className}
        `}>
            {children}
        </p>
    );
}

export function ProjectName({ children, className = '' }: { children: ReactNode; className?: string }) {
    return (
        <h3 className={`
            font-display text-2xl md:text-3xl lg:text-4xl 
            font-semibold text-white 
            mb-4 tracking-tight
            ${className}
        `}>
            {children}
        </h3>
    );
}

export function TechStack({ children, className = '' }: { children: ReactNode; className?: string }) {
    return (
        <p className={`
            text-sm font-mono 
            text-amber-400/80 
            mb-4 tracking-wide
            ${className}
        `}>
            {children}
        </p>
    );
}

export function Description({ children, className = '' }: { children: ReactNode; className?: string }) {
    return (
        <p className={`
            text-sm md:text-base 
            text-white/60 
            leading-relaxed font-light
            ${className}
        `}>
            {children}
        </p>
    );
}

export function Metric({ value, label, className = '' }: { value: string; label: string; className?: string }) {
    return (
        <div className={`mb-4 ${className}`}>
            <span className="font-mono text-lg md:text-xl text-emerald-400 font-semibold">{value}</span>
            <span className="text-white/50 ml-3 text-sm font-light">{label}</span>
        </div>
    );
}

export function Role({ children, className = '' }: { children: ReactNode; className?: string }) {
    return (
        <h3 className={`
            font-display text-lg md:text-xl 
            font-semibold text-white 
            mb-5 tracking-tight
            ${className}
        `}>
            {children}
        </h3>
    );
}

export function ActionButton({
    href,
    children,
    primary = false,
    className = ''
}: {
    href: string;
    children: ReactNode;
    primary?: boolean;
    className?: string;
}) {
    return (
        <a
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className={`
                inline-flex items-center justify-center gap-2.5
                px-6 py-3 rounded-2xl text-sm font-medium
                transition-all duration-300 ease-out
                ${primary
                    ? `bg-gradient-to-r from-purple-600 via-purple-500 to-violet-600 
                       text-white shadow-lg shadow-purple-500/25
                       hover:shadow-purple-500/40 hover:scale-[1.02]
                       border border-purple-400/20`
                    : `bg-white/[0.03] text-white/90 
                       border border-white/10 
                       hover:bg-white/[0.06] hover:border-white/20`
                }
                ${className}
            `}
        >
            {children}
        </a>
    );
}

export function SkillBadge({ children, className = '' }: { children: ReactNode; className?: string }) {
    return (
        <span className={`
            inline-flex items-center
            px-3 py-1.5 m-0.5
            font-mono text-xs font-medium
            bg-white/[0.03] border border-white/[0.06]
            rounded-xl text-white/70
            hover:bg-white/[0.06] hover:border-purple-500/20 hover:text-white/90
            transition-all duration-200
            ${className}
        `}>
            {children}
        </span>
    );
}
