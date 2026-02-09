import React from 'react';

const GridFrame = ({ children }) => {
    return (
        <div className="min-h-screen bg-brutal-white text-brutal-black font-body selection:bg-brutal-red selection:text-white relative">
            {/* Fixed Grid Background */}
            <div className="fixed inset-0 pointer-events-none z-0 opacity-10"
                style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
            </div>

            {/* Main Border Frame */}
            <div className="fixed inset-4 border-3 border-brutal-black z-50 pointer-events-none md:block hidden"></div>

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
};

export default GridFrame;
