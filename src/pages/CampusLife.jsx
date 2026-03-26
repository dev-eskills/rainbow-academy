import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Play, Camera, Maximize2, Sparkles, Heart,
    Zap, Globe, Trophy, Music, Clapperboard, X,
    PlayCircle
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { mediaItems } from '../mock-data/mediaData';

const CampusGallery = () => {
    const [selectedMedia, setSelectedMedia] = useState(null);

    return (
        <div className="bg-white min-h-screen">

            {/* --- 1. HERO HEADER --- */}
            <section className="relative min-h-[70vh] flex items-center pt-32 pb-20 overflow-hidden">

                {/* --- 1. DYNAMIC BACKGROUND LAYER --- */}
                <div className="absolute inset-0 z-0">
                    {/* Background Image with Ken Burns Effect */}
                    <motion.img
                        initial={{ scale: 1.2 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 10, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
                        src="https://images.unsplash.com/photo-1523050853063-bd80e295c227?q=80&w=2070"
                        className="w-full h-full object-cover grayscale-[20%]"
                        alt="Campus Aerial View"
                    />

                    {/* Multi-layered Overlays for High-End Look */}
                    <div className="absolute inset-0 bg-[#001529]/80 backdrop-blur-[2px]" /> {/* Dark tint */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#001529] via-transparent to-transparent" /> {/* Side Fade */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" /> {/* Bottom Fade to Content */}

                    {/* Animated Mesh Glows */}
                    <motion.div
                        animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.2, 1] }}
                        transition={{ duration: 8, repeat: Infinity }}
                        className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-sky-500/30 blur-[120px] rounded-full"
                    />
                </div>

                {/* --- 2. CONTENT LAYER --- */}
                <div className="container mx-auto px-6 lg:px-16 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-12">

                        <div className="max-w-4xl text-center md:text-left">
                            {/* Glass Badge */}
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="inline-flex items-center gap-3 mb-8 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-2 rounded-2xl"
                            >
                                <Clapperboard className="text-sky-400" size={18} />
                                <span className="text-sky-100 font-black uppercase tracking-[0.4em] text-[10px]">Campus Media Hub</span>
                            </motion.div>

                            {/* Huge Editorial Heading */}
                            <motion.h1
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                className="text-6xl md:text-9xl font-black text-white tracking-tighter leading-[0.85] mb-6"
                            >
                                Life at <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-400 italic">Rainbow.</span>
                            </motion.h1>

                            {/* Interactive Play Button for Video Promo */}
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                className="flex items-center gap-4 text-white/80 font-bold uppercase tracking-widest text-xs group"
                            >
                                <div className="w-16 h-16 rounded-full border border-sky-500/50 flex items-center justify-center group-hover:bg-sky-500 transition-all duration-500 shadow-2xl shadow-sky-500/20">
                                    <PlayCircle size={28} className="text-white" />
                                </div>
                                <span>Play 2026 Promo</span>
                            </motion.button>
                        </div>

                        {/* Side Quote with Vertical Line */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="max-w-xs relative pl-8 border-l-2 border-sky-500/50"
                        >
                            <Sparkles className="text-sky-400 mb-4" size={24} />
                            <p className="text-slate-300 text-lg italic font-medium leading-relaxed">
                                "A visual chronicle of discovery, friendship, and the pursuit of excellence."
                            </p>
                            <div className="mt-4 flex gap-2">
                                <div className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-sky-500">Live Updates</span>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Floating Top Detail */}
                <div className="absolute top-0 right-0 p-12 hidden lg:block">
                    <div className="text-white/20 font-black text-9xl select-none">2026</div>
                </div>
            </section>
            {/* --- 2. DYNAMIC MOSAIC GALLERY --- */}
            <section className="py-20 container mx-auto px-6 lg:px-16">
                <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-6 h-auto md:h-[1000px]">
                    {mediaItems.map((item) => (
                        <motion.div
                            key={item.id}
                            whileHover={{ y: -10 }}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            onClick={() => setSelectedMedia(item)}
                            className={`group relative rounded-[3rem] overflow-hidden cursor-pointer shadow-2xl shadow-sky-100/50 border-4 border-white ${item.gridClass}`}
                        >
                            {/* Image Background */}
                            <img
                                src={item.img}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                alt={item.title}
                            />

                            {/* Dark Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent opacity-80 md:opacity-0 md:group-hover:opacity-90 transition-all duration-500" />

                            {/* Top Badges */}
                            <div className="absolute top-6 left-6 flex items-center gap-3 z-20">
                                <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl border border-white/30 text-white">
                                    {item.type === 'video' ? <Play size={18} fill="currentColor" /> : <Camera size={18} />}
                                </div>
                                <span className="bg-sky-500/90 backdrop-blur-md text-white text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest">
                                    {item.category}
                                </span>
                            </div>

                            {/* Info Content */}
                            <div className="absolute inset-x-8 bottom-8 z-20 md:translate-y-6 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-500">
                                <h3 className="text-white text-2xl font-black mb-3 tracking-tight leading-tight">{item.title}</h3>
                                {item.type === 'video' && (
                                    <div className="flex items-center gap-4 text-sky-400 text-[10px] font-bold uppercase tracking-widest">
                                        <span className="flex items-center gap-2"><Heart size={14} fill="currentColor" /> {item.views}</span>
                                        <span className="text-white/40">|</span>
                                        <span className="text-white">Watch Reel</span>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* --- 3. INFRASTRUCTURE & SAFETY BENTO --- */}
            <section className="py-24 bg-slate-50">
                <div className="container mx-auto px-6 lg:px-16">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter">Campus Infrastructure.</h2>
                        <p className="text-slate-500 mt-4 font-medium uppercase tracking-[0.2em] text-xs text-sky-600">Smart • Safe • Sustainable</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white p-10 rounded-[3rem] shadow-xl shadow-sky-100 flex flex-col items-center text-center group border border-sky-50">
                            <div className="w-16 h-16 bg-sky-50 text-sky-500 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-sky-500 group-hover:text-white transition-all">
                                <Globe size={30} />
                            </div>
                            <h4 className="text-xl font-black text-slate-900 mb-4">21-Acre Ecosystem</h4>
                            <p className="text-slate-500 text-sm leading-relaxed">Indore's greenest campus with specialized botanical zones and smart infrastructure.</p>
                        </div>

                        <div className="bg-sky-500 p-10 rounded-[3rem] shadow-xl text-white flex flex-col items-center text-center group">
                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                                <Trophy size={30} />
                            </div>
                            <h4 className="text-xl font-black mb-4">World-Class Sports</h4>
                            <p className="text-sky-50 text-sm leading-relaxed">Olympic-standard aquatic center, equestrian range, and international cricket turf.</p>
                        </div>

                        <div className="bg-white p-10 rounded-[3rem] shadow-xl shadow-sky-100 flex flex-col items-center text-center group border border-sky-50">
                            <div className="w-16 h-16 bg-sky-50 text-sky-500 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-sky-500 group-hover:text-white transition-all">
                                <Music size={30} />
                            </div>
                            <h4 className="text-xl font-black text-slate-900 mb-4">Creative Studios</h4>
                            <p className="text-slate-500 text-sm leading-relaxed">Advanced music conservatory, pottery barn, and classical dance amphitheaters.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- 4. CTA SECTION --- */}
            <section className="py-24 px-6">
                <div className="container mx-auto max-w-6xl bg-slate-900 rounded-[4rem] p-12 md:p-24 text-center text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/20 blur-[100px] rounded-full" />
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }}>
                        <h2 className="text-4xl md:text-7xl font-black mb-8 leading-none tracking-tighter">Experience it <span className="text-sky-400 italic">First-Hand.</span></h2>
                        <p className="text-slate-400 max-w-xl mx-auto mb-12 text-lg font-medium opacity-90 italic">
                            "Photos capture moments, but a visit captures the spirit. Walk our halls and see our happy learners in action."
                        </p>
                        <NavLink
                            to="/contact"
                            className="inline-block bg-sky-500 text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-white hover:text-slate-900 transition-all shadow-2xl"
                        >
                            Book a Campus Tour
                        </NavLink>
                    </motion.div>
                </div>
            </section>

            {/* --- MEDIA MODAL (POPS UP ON CLICK) --- */}
            <AnimatePresence>
                {selectedMedia && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-6"
                    >
                        <button
                            onClick={() => setSelectedMedia(null)}
                            className="absolute top-10 right-10 text-white hover:text-sky-400 transition-colors"
                        >
                            <X size={40} />
                        </button>
                        <div className="max-w-5xl w-full text-center">
                            <div className="aspect-video bg-black rounded-[3rem] overflow-hidden mb-8 shadow-2xl relative">
                                <img src={selectedMedia.img} className="w-full h-full object-cover opacity-50" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-24 h-24 bg-sky-500 rounded-full flex items-center justify-center text-white animate-pulse">
                                        <Play fill="white" size={40} />
                                    </div>
                                </div>
                            </div>
                            <h2 className="text-white text-4xl font-black mb-4 uppercase tracking-tighter">{selectedMedia.title}</h2>
                            <span className="text-sky-400 font-bold uppercase tracking-widest text-xs">{selectedMedia.category}</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};

export default CampusGallery;