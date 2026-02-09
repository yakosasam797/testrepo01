import React from 'react';
import { cn } from '../../lib/utils';

/**
 * BrutalistImage — Image component with brutalist treatments:
 * - Grayscale / desaturated
 * - Thick black borders
 * - Grid overlay texture
 * - Hard edges, no feathering
 * - Optional duotone (black/white/orange)
 * - Optional text overlay
 */

const BrutalistImage = ({
    src,
    alt = '',
    className = '',
    variant = 'grayscale',     // 'grayscale' | 'duotone' | 'raw'
    overlay = false,           // grid overlay
    children,                  // text overlay content
    aspectRatio = 'aspect-video',
    ...props
}) => {
    const filterStyles = {
        grayscale: 'grayscale(100%) contrast(1.2)',
        duotone: 'grayscale(100%) contrast(1.4) brightness(0.9)',
        raw: 'none',
    };

    return (
        <div
            className={cn(
                'relative overflow-hidden border-3 border-brutal-black group',
                aspectRatio,
                className
            )}
            {...props}
        >
            {/* Image */}
            <img
                src={src}
                alt={alt}
                loading="lazy"
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                style={{ filter: filterStyles[variant] || filterStyles.grayscale }}
                onError={(e) => {
                    e.target.style.display = 'none';
                }}
            />

            {/* Duotone orange overlay */}
            {variant === 'duotone' && (
                <div
                    className="absolute inset-0 mix-blend-multiply pointer-events-none"
                    style={{ backgroundColor: 'rgba(255, 68, 0, 0.3)' }}
                />
            )}

            {/* Grid overlay texture */}
            {overlay && (
                <div
                    className="absolute inset-0 pointer-events-none opacity-20 z-10"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(0,0,0,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.4) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                    }}
                />
            )}

            {/* Hard edge frame inside */}
            <div className="absolute inset-0 border-3 border-brutal-black pointer-events-none z-20" />

            {/* Text overlay slot */}
            {children && (
                <div className="absolute bottom-0 left-0 right-0 bg-brutal-black/80 p-4 z-30">
                    {children}
                </div>
            )}
        </div>
    );
};

export default BrutalistImage;
