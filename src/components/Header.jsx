import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, Instagram, Facebook, Youtube } from 'lucide-react';

function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Academics', path: '/academics' },
        { name: 'Admissions', path: '/admissions' },
        { name: 'Campus Life', path: '/campus' },
        { name: 'Contact Us', path: '/contact' },
    ];

    return (
        <header className={`fixed top-0 left-0 w-full z-100 transition-all duration-500 ${isScrolled ? 'bg-white shadow-xl py-2' : 'bg-transparent py-4'
            }`}>
            {/* --- TOP UTILITY BAR --- */}
            <div className={`hidden lg:block border-b border-white/10 transition-all duration-300 ${isScrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-10 opacity-100'
                }`}>
                <div className="container mx-auto flex h-full items-center justify-between px-6 text-[11px] uppercase tracking-widest font-bold text-white/90">
                    <div className="flex gap-8">
                        <span className="flex items-center gap-2 group cursor-pointer">
                            <Phone size={14} className="text-sky-400 group-hover:scale-110 transition-transform" />
                            <span className='text-gray-800'>+91 98765 43210</span>
                        </span>
                        <span className="flex items-center gap-2 group cursor-pointer">
                            <Mail size={14} className="text-sky-400 group-hover:scale-110 transition-transform" />
                            <span className='text-gray-800'> info@rainbowschool.edu</span>
                        </span>
                    </div>
                    <div className="flex gap-5 items-center">
                        <Facebook size={14} className="hover:text-sky-400 transition-colors cursor-pointer" />
                        <Instagram size={14} className="hover:text-sky-400 transition-colors cursor-pointer" />
                        <Youtube size={14} className="hover:text-sky-400 transition-colors cursor-pointer" />
                    </div>
                </div>
            </div>

            {/* --- MAIN NAVIGATION --- */}
            <div className="container mx-auto flex items-center justify-between px-6">
                {/* LOGO */}
                <NavLink to="/" className="flex items-center">
                    <img
                        src="/logo2.png"
                        alt="Rainbow International Logo"
                        className={`transition-all duration-500 text-red-800 ${isScrolled ? 'h-10 scale-90' : 'h-17'}`}
                    />
                </NavLink>

                {/* DESKTOP NAV */}
                <nav className="hidden lg:flex items-center gap-2">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            className={({ isActive }) => `
                                relative px-4 py-2 text-[12px] font-black uppercase tracking-widest transition-all group
                                ${isScrolled ? 'text-slate-600' : 'text-sky-300'}
                                ${isActive ? (isScrolled ? 'text-sky-600' : 'text-sky-300') : ''}
                            `}
                        >
                            {link.name}
                            <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-sky-400 transition-all group-hover:w-1/2`} />
                        </NavLink>
                    ))}

                    {/* PAY FEE BUTTON */}
                    <button className={`ml-6 px-8 py-3 rounded-full text-[11px] font-black uppercase tracking-widest transition-all shadow-lg active:scale-95 ${isScrolled
                        ? 'bg-sky-700 text-white hover:bg-slate-900'
                        : 'bg-white text-sky-600 hover:bg-sky-700 hover:text-white'
                        }`}>
                        Pay Fee
                    </button>
                </nav>

                {/* MOBILE TOGGLE */}
                <button
                    className={`lg:hidden p-2 transition-transform active:scale-90 ${isScrolled ? 'text-sky-600' : 'text-sky-300'
                        }`}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
                </button>
            </div>

            {/* MOBILE MENU */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 bg-sky-700 z-110 flex flex-col pt-32 px-10 lg:hidden overflow-y-auto"
                    >
                        <div className="flex flex-col gap-8 pb-20">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <NavLink
                                        to={link.path}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-4xl font-black text-sky-100 uppercase tracking-tighter hover:text-sky-300 transition-colors"
                                    >
                                        {link.name}
                                    </NavLink>

                                </motion.div>
                            ))}
                            <Link to="/contact">
                                <button onClick={() => setIsMobileMenuOpen(false)} className="bg-sky-100 text-sky-700 py-5 px-11 rounded-2xl font-black uppercase tracking-widest text-sm shadow-2xl cursor-pointer">
                                    Online Admission
                                </button>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header >
    );
}

export default Header;