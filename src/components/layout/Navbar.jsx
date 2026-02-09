import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '../../lib/utils';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Projects', path: '/projects' },
        { name: 'Clientele', path: '/clientele' },
        { name: 'Careers', path: '/careers' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-brutal-white border-b-3 border-brutal-black">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center relative">
                {/* Logo */}
                <Link to="/" className="text-2xl font-display font-black tracking-tighter hover:text-brutal-red transition-colors uppercase">
                    Fazli Associates
                </Link>

                {/* Desktop Menu */}
                <div className="hidden lg:flex gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="font-bold uppercase tracking-wider hover:bg-brutal-black hover:text-brutal-white px-2 py-1 transition-all"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="lg:hidden p-2 border-2 border-brutal-black hover:bg-brutal-black hover:text-brutal-white transition-colors"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden absolute top-full left-0 w-full bg-brutal-white border-b-3 border-brutal-black p-4 flex flex-col gap-4 shadow-brutal">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="font-bold uppercase tracking-wider text-xl hover:translate-x-2 transition-transform"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
