'use client';

import { useRef, useEffect } from 'react';
import { SectionConfig, getFramePath } from '@/hooks/useScrollSequence';

interface ScrollyCanvasProps {
    currentSection: SectionConfig;
    currentFrameIndex: number;
    loadedImages: Map<string, HTMLImageElement>;
}

export default function ScrollyCanvas({
    currentSection,
    currentFrameIndex,
    loadedImages
}: ScrollyCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            drawFrame();
        };

        const drawFrame = () => {
            const framePath = getFramePath(currentSection.folder, currentFrameIndex);
            const img = loadedImages.get(framePath);

            if (img && img.complete && img.naturalWidth > 0) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                // Cover the canvas while maintaining aspect ratio
                const scale = Math.max(
                    canvas.width / img.naturalWidth,
                    canvas.height / img.naturalHeight
                );

                const scaledWidth = img.naturalWidth * scale;
                const scaledHeight = img.naturalHeight * scale;
                const x = (canvas.width - scaledWidth) / 2;
                const y = (canvas.height - scaledHeight) / 2;

                ctx.drawImage(img, x, y, scaledWidth, scaledHeight);
            } else {
                // Fallback gradient background
                const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
                gradient.addColorStop(0, '#0a0a0a');
                gradient.addColorStop(0.5, '#1a1a2e');
                gradient.addColorStop(1, '#0a0a0a');
                ctx.fillStyle = gradient;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        return () => {
            window.removeEventListener('resize', resizeCanvas);
        };
    }, [currentSection, currentFrameIndex, loadedImages]);

    return (
        <canvas
            ref={canvasRef}
            className="fixed top-0 left-0 w-full h-full -z-10"
            style={{
                backgroundColor: '#0a0a0a',
                imageRendering: 'crisp-edges'
            }}
        />
    );
}
