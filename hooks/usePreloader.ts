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
        // Force scroll to top immediately - runs before images load
        if ('scrollRestoration' in history) {
            history.scrollRestoration = 'manual';
        }
        window.scrollTo(0, 0);

        const loadImages = async () => {
            const allFramePaths: string[] = [];

            // Collect all frame paths
            for (const section of SECTIONS) {
                for (let i = 0; i < section.frameCount; i++) {
                    allFramePaths.push(getFramePath(section.folder, i));
                }
            }

            const totalImages = allFramePaths.length;
            let loadedCount = 0;

            const loadImage = (src: string): Promise<HTMLImageElement> => {
                return new Promise((resolve, reject) => {
                    const img = new Image();
                    img.onload = () => {
                        imagesRef.current.set(src, img);
                        loadedCount++;
                        setState(prev => ({
                            ...prev,
                            progress: loadedCount / totalImages,
                            loadedImages: new Map(imagesRef.current),
                        }));
                        resolve(img);
                    };
                    img.onerror = () => {
                        loadedCount++;
                        setState(prev => ({
                            ...prev,
                            progress: loadedCount / totalImages,
                        }));
                        // Resolve anyway to continue loading other images
                        resolve(img);
                    };
                    img.src = src;
                });
            };

            try {
                // Load images in batches for better performance
                const batchSize = 10;
                for (let i = 0; i < allFramePaths.length; i += batchSize) {
                    const batch = allFramePaths.slice(i, i + batchSize);
                    await Promise.all(batch.map(loadImage));
                }

                setState(prev => ({
                    ...prev,
                    isLoading: false,
                    loadedImages: new Map(imagesRef.current),
                }));
            } catch (error) {
                setState(prev => ({
                    ...prev,
                    isLoading: false,
                    error: 'Failed to load some images',
                }));
            }
        };

        loadImages();
    }, []);

    return state;
}
