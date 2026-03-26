import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Mail, Instagram, Facebook, Youtube } from 'lucide-react';

function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [openSubmenu, setOpenSubmenu] = useState(null);

    const timeoutRef = useRef(null);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        {
            name: 'About Us',
            path: '/about',
            submenu: [
                { name: 'School Overview', path: '/about' },
                { name: 'Principal Message', path: '/principal-message' },
                { name: 'Director Message', path: '/director-message' },
            ]
        },
        { name: 'Academics', path: '/academics' },
        { name: 'Admissions', path: '/admissions' },
        { name: 'Campus Life', path: '/campus' },
        {
            name: 'Downloads',
            path: '#',
            submenu: [
                { name: 'Brochure', path: '/brochure.pdf', isDownload: true },
                { name: 'Pamphlets', path: '/pamphlet.pdf', isDownload: true },
                { name: 'Privacy Policy', path: '/privacy_policy.pdf', isDownload: true },
            ]
        },
        { name: 'Contact Us', path: '/contact' },
    ];

    const handleMouseEnter = (name) => {
        clearTimeout(timeoutRef.current);
        setOpenSubmenu(name);
    };

    const handleMouseLeave = (e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
            timeoutRef.current = setTimeout(() => {
                setOpenSubmenu(null);
            }, 150);
        }
    };

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [isMobileMenuOpen]);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    return (
        <header className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 ${
            isScrolled 
            ? 'py-3 bg-white border-b border-slate-200 shadow-sm' 
            : 'py-2 bg-transparent' 
        }`}>
            <div className="container mx-auto px-4 lg:px-8 xl:px-12 flex items-center justify-between gap-2">
                
                {/* LOGO AREA */}
                <NavLink to="/" className="relative z-[1001] group flex-shrink-0">
                    <div className={`transition-all duration-500 overflow-hidden ${isScrolled ? 'h-10 w-10' : 'h-14 w-14 lg:h-16 lg:w-16'}`}>
                        <img
                            src="/logo2.png"
                            alt="Logo"
                            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                        />
                    </div>
                </NavLink>

                {/* DESKTOP NAVIGATION */}
                <nav className="hidden lg:flex items-center gap-1 xl:gap-2 bg-slate-900/5 hover:bg-slate-900/10 transition-colors rounded-full px-1.5 py-1 backdrop-blur-sm border border-white/10 mx-2">
                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className="relative group mr-0.5"
                            onMouseEnter={() => link.submenu && handleMouseEnter(link.name)}
                            onMouseLeave={handleMouseLeave}
                        >
                            {link.isExternal ? (
                                <a
                                    href={link.path}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`
                                        px-4 xl:px-6 py-2.5 rounded-full text-[11px] xl:text-[12px] font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 whitespace-nowrap
                                        ${isScrolled ? 'text-slate-700 hover:bg-slate-50' : 'text-slate-900 hover:bg-white/30'}
                                    `}
                                >
                                    {link.name}
                                </a>
                            ) : (
                                <NavLink
                                    to={link.path}
                                    className={({ isActive }) => `
                                        px-4 xl:px-6 py-2.5 rounded-full text-[11px] xl:text-[12px] font-bold uppercase tracking-widest transition-all duration-300 flex items-center gap-2 whitespace-nowrap
                                        ${isActive 
                                            ? 'bg-[#0056a0] text-white shadow-md' 
                                            : (isScrolled ? 'text-slate-700 hover:bg-slate-50' : 'text-slate-900 hover:bg-white/30')}
                                    `}
                                >
                                    {link.name}
                                    {link.submenu && (
                                        <motion.span 
                                            animate={{ rotate: openSubmenu === link.name ? 180 : 0 }}
                                            className="inline-block opacity-60"
                                        >
                                            <svg width="6" height="4" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                            </svg>
                                        </motion.span>
                                    )}
                                </NavLink>
                            )}

                            {/* DROPDOWN */}
                            <AnimatePresence>
                                {link.submenu && openSubmenu === link.name && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 15, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 5, scale: 1 }}
                                        exit={{ opacity: 0, y: 15, scale: 0.95 }}
                                        transition={{ duration: 0.2, ease: "easeOut" }}
                                        className="absolute top-full left-0 w-64 bg-white/90 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-2xl border border-sky-100 p-2 mt-2"
                                    >
                                        {link.submenu.map((sub) => (
                                            sub.isDownload ? (
                                                <a
                                                    key={sub.name}
                                                    href={sub.path}
                                                    download
                                                    className="block px-5 py-4 rounded-2xl text-[11px] font-bold uppercase tracking-wider transition-all text-slate-600 hover:bg-[#0056a0] hover:text-white"
                                                >
                                                    {sub.name}
                                                </a>
                                            ) : (
                                                <NavLink
                                                    key={sub.name}
                                                    to={sub.path}
                                                    className={({ isActive }) => `
                                                        block px-5 py-4 rounded-2xl text-[11px] font-bold uppercase tracking-wider transition-all
                                                        ${isActive 
                                                            ? 'bg-blue-50 text-[#0056a0]' 
                                                            : 'text-slate-600 hover:bg-[#0056a0] hover:text-white'}
                                                    `}
                                                >
                                                    {sub.name}
                                                </NavLink>
                                            )
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </nav>

                {/* ACTION AREA (Simplified) */}
                
            </div>

            {/* UPGRADED MOBILE MENU */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 bg-slate-950/60 backdrop-blur-md z-[1100]"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 h-[100dvh] w-[85%] sm:w-[400px] bg-white z-[1200] shadow-2xl flex flex-col"
                        >
                            <div className="pt-24 px-8 flex-1 overflow-y-auto pb-12">
                                <div className="space-y-6">
                                    {navLinks.map((link, i) => (
                                        <motion.div 
                                            key={link.name}
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.1 * i }}
                                        >
                                            <div className="flex flex-col gap-4">
                                                {link.isExternal ? (
                                                    <a
                                                        href={link.path}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="text-4xl font-bold text-slate-900 uppercase tracking-tighter hover:text-[#0056a0] transition-colors"
                                                    >
                                                        {link.name}
                                                    </a>
                                                ) : (
                                                    <NavLink
                                                        to={link.path}
                                                        className="text-4xl font-bold text-slate-900 uppercase tracking-tighter hover:text-[#0056a0] transition-colors"
                                                    >
                                                        {link.name}
                                                    </NavLink>
                                                )}
                                                
                                                {link.submenu && (
                                                    <div className="flex flex-col gap-4 ml-4 border-l-4 border-slate-100 pl-6 py-2">
                                                        {link.submenu.map((sub) => (
                                                            sub.isDownload ? (
                                                                <a
                                                                    key={sub.name}
                                                                    href={sub.path}
                                                                    download
                                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                                    className="text-xl font-bold text-slate-500 hover:text-[#0056a0] transition-colors uppercase tracking-widest"
                                                                >
                                                                    {sub.name}
                                                                </a>
                                                            ) : (
                                                                <NavLink
                                                                    key={sub.name}
                                                                    to={sub.path}
                                                                    className="text-xl font-bold text-slate-500 hover:text-[#0056a0] transition-colors uppercase tracking-widest"
                                                                >
                                                                    {sub.name}
                                                                </NavLink>
                                                            )
                                                        ))}
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            <div className="p-8 bg-slate-50">
                                <NavLink
                                    to="/admissions"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="block w-full bg-[#0056a0] text-white py-5 rounded-3xl font-bold uppercase tracking-widest shadow-xl text-center active:scale-95 transition-transform"
                                >
                                    Admissions Open
                                </NavLink>
                                <div className="mt-8 flex justify-center gap-6 text-slate-400">
                                    <Facebook size={20} className="hover:text-[#0056a0] transition-colors" />
                                    <Instagram size={20} className="hover:text-[#0056a0] transition-colors" />
                                    <Youtube size={20} className="hover:text-[#0056a0] transition-colors" />
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    );
}

export default Header;