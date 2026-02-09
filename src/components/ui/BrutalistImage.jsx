import React from 'react';
import { cn } from '../../lib/utils';

/**
 * BrutalistImage — Image component with brutalist treatments:
 * - Grayscale by default, FULL COLOR on hover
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
    return (
        <div
            className={cn(
                'relative overflow-hidden border-3 border-brutal-black group',
                aspectRatio,
                className
            )}
            {...props}
        >
            {/* Image — grayscale by default, color on hover */}
            <img
                src={src}
                alt={alt}
                loading="lazy"
                className={cn(
                    'w-full h-full object-cover transition-all duration-700 group-hover:scale-105',
                    variant === 'raw' ? '' : 'grayscale contrast-[1.2] group-hover:grayscale-0 group-hover:contrast-100',
                )}
                onError={(e) => {
                    e.target.style.display = 'none';
                }}
            />

            {/* Duotone orange overlay — fades out on hover */}
            {variant === 'duotone' && (
                <div
                    className="absolute inset-0 mix-blend-multiply pointer-events-none transition-opacity duration-700 group-hover:opacity-0"
                    style={{ backgroundColor: 'rgba(255, 68, 0, 0.3)' }}
                />
            )}

            {/* Grid overlay texture */}
            {overlay && (
                <div
                    className="absolute inset-0 pointer-events-none opacity-20 z-10 transition-opacity duration-500 group-hover:opacity-5"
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
