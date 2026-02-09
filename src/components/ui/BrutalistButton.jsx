import React from 'react';
import { cn } from '../../lib/utils';
// Wait, I can't create multiple files in one go easily with write_to_file easily if they depend on each other immediately in the same turn without valid imports.
// I'll create the utils file first in a separate tool call in this turn if possible, or just inline it for now?
// No, I'll create `src/lib/utils.js` (or `.ts` if I was using TS, but this is JS/JSX project based on "vite ... -- --template react" which is usually JS unless "react-ts" is specified).
// The user didn't specify TS, and the prompt implies JS ("vite.config.js").
// So I will use `.js`/`.jsx`.

// Re-thinking: I will create `src/lib/utils.js` in a separate `write_to_file` call in this same turn.

// Back to Button.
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
