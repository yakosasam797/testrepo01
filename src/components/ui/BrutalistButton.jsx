import React from 'react';
import { cn } from '../../lib/utils';

const BrutalistButton = ({ children, className, variant = 'white', ...props }) => {
    const baseStyles = "px-6 py-3 font-bold uppercase tracking-wider border-3 border-brutal-black transition-all active:translate-x-[4px] active:translate-y-[4px] active:shadow-none";

    const variants = {
        white: "bg-brutal-white text-brutal-black shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-brutal-sm",
        black: "bg-brutal-black text-brutal-white shadow-brutal hover:bg-brutal-dark-gray hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-brutal-sm",
        red: "bg-brutal-red text-brutal-white shadow-brutal hover:opacity-90 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-brutal-sm",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </button>
    );
};

export default BrutalistButton;
