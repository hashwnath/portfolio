'use client';

import { useState, useEffect, useRef } from 'react';
import { SECTIONS, getFramePath } from './useScrollSequence';

export interface PreloadState {
    isLoading: boolean;
    progress: number;
    loadedImages: Map<string, HTMLImageElement>;
    error: string | null;
}

export function usePreloader() {
    const [state, setState] = useState<PreloadState>({
        isLoading: true,
        progress: 0,
        loadedImages: new Map(),
        error: null,
    });

    const imagesRef = useRef<Map<string, HTMLImageElement>>(new Map());

    useEffect(() => {
        const loadImage = (src: string): Promise<void> => {
            return new Promise((resolve) => {
                const img = new Image();
                img.onload = () => {
                    imagesRef.current.set(src, img);
                    resolve();
                };
                img.onerror = () => resolve();
                img.src = src;
            });
        };

        const loadImages = async () => {
            // Phase 1: Load first two sections (hero + about) to unblock the page
            const criticalSections = SECTIONS.slice(0, 2);
            const criticalPaths: string[] = [];
            for (const section of criticalSections) {
                for (let i = 0; i < section.frameCount; i++) {
                    criticalPaths.push(getFramePath(section.folder, i));
                }
            }

            const totalImages = SECTIONS.reduce((sum, s) => sum + s.frameCount, 0);
            let loadedCount = 0;

            // Load critical frames in batches of 15
            for (let i = 0; i < criticalPaths.length; i += 15) {
                const batch = criticalPaths.slice(i, i + 15);
                await Promise.all(batch.map(loadImage));
                loadedCount += batch.length;
                setState(prev => ({ ...prev, progress: loadedCount / totalImages }));
            }

            // Unblock the page
            setState(prev => ({
                ...prev,
                isLoading: false,
                loadedImages: new Map(imagesRef.current),
            }));

            // Phase 2: Load remaining sections in background
            const remainingSections = SECTIONS.slice(2);
            const remainingPaths: string[] = [];
            for (const section of remainingSections) {
                for (let i = 0; i < section.frameCount; i++) {
                    remainingPaths.push(getFramePath(section.folder, i));
                }
            }

            for (let i = 0; i < remainingPaths.length; i += 20) {
                const batch = remainingPaths.slice(i, i + 20);
                await Promise.all(batch.map(loadImage));
                loadedCount += batch.length;
            }

            // Final sync
            setState(prev => ({
                ...prev,
                progress: 1,
                loadedImages: new Map(imagesRef.current),
            }));
        };

        loadImages();
    }, []);

    return state;
}
