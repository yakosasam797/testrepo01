import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-brutal-black text-brutal-white border-t-3 border-brutal-black pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <h2 className="text-6xl font-display font-black uppercase tracking-tighter leading-none mb-6">
                            Fazli<br />Associates
                        </h2>
                        <p className="font-body text-brutal-gray max-w-md">
                            Door # – 23-9-632, ‘Vibuthi’ Near First Bridge, Jeppu, Mangalore – 575001
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="text-xl font-bold uppercase mb-6 border-b-2 border-brutal-white pb-2 inline-block">Menu</h3>
                        <ul className="space-y-3 font-body">
                            {['Home', 'About Us', 'Services', 'Projects', 'Careers', 'Contact '].map((item) => (
                                <li key={item}>
                                    <Link to={`/${item.toLowerCase().replace(' ', '-')}`} className="hover:text-brutal-red hover:underline decoration-2 underline-offset-4 transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social / Contact */}
                    <div>
                        <h3 className="text-xl font-bold uppercase mb-6 border-b-2 border-brutal-white pb-2 inline-block">Contact</h3>
                        <ul className="space-y-3 font-body text-brutal-gray">
                            <li>+91 824 241 9515</li>
                            <li>studio@fazliassociates.in</li>
                            <li className="pt-4 flex gap-4">
                                <a href="#" className="hover:text-brutal-red transition-colors">LinkedIn</a>
                                <a href="#" className="hover:text-brutal-red transition-colors">Instagram</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-brutal-dark-gray pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-body text-brutal-gray">
                    <p>&copy; {new Date().getFullYear()} Fazli Associates. All rights reserved.</p>
                    <p className="uppercase tracking-widest mt-4 md:mt-0 opacity-50">Designed by Antigravity</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
