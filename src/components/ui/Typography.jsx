import React from 'react';
import { cn } from '../../lib/utils';

export const Heading = ({ level = 1, children, className, ...props }) => {
    const Tag = `h${level}`;

    const styles = {
        1: "text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6",
        2: "text-4xl md:text-6xl font-bold uppercase tracking-tight leading-tight mb-4",
        3: "text-2xl md:text-4xl font-bold uppercase tracking-tight mb-3",
        4: "text-xl md:text-2xl font-bold uppercase tracking-wide mb-2",
    };

    return (
        <Tag className={cn(styles[level], className)} {...props}>
            {children}
        </Tag>
    );
};

export const Text = ({ children, className, mono = false, ...props }) => {
    return (
        <p
            className={cn(
                "text-base md:text-lg leading-relaxed mb-4",
                mono ? "font-body text-sm tracking-wide" : "font-sans",
                className
            )}
            {...props}
        >
            {children}
        </p>
    );
};
