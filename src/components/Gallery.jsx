import React from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Sparkles } from 'lucide-react';
import { galleryItems } from '../mock-data/gallery';

function Gallery() {
    return (
        <section className="py-12 md:py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-16">

                {/* --- HEADER --- */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
                    <div className="max-w-2xl text-left">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-3 mb-4"
                        >
                            <Sparkles className="text-sky-700" size={18} />
                            <span className="text-sky-600 font-black uppercase tracking-[0.4em] text-[10px]">Visual Journey</span>
                        </motion.div>
                        <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-none tracking-tighter">
                            Life at <span className="text-sky-700">Rainbow.</span>
                        </h2>
                    </div>
                    <p className="hidden md:block text-slate-400 font-medium italic text-base border-l-2 border-sky-100 pl-6">
                        "Where every day is a new discovery"
                    </p>
                </div>

                {/* --- RESPONSIVE BENTO GRID --- */}
                {/* 1 col on mobile, 4 cols on tablet/desktop */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 md:h-[750px]">
                    {galleryItems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.98 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            viewport={{ once: true }}
                            className={`rounded-[2rem] md:rounded-[3rem] overflow-hidden group relative shadow-xl border-2 md:border-4 border-white ${item.gridClass}`}
                        >
                            <img
                                src={item.img}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                                alt={item.title}
                            />

                            {/* --- MOBILE-FRIENDLY OVERLAY --- */}
                            {/* Gradient is always visible slightly on mobile for legibility */}
                            <div className="absolute inset-0 bg-gradient-to-t from-sky-900/60 via-transparent to-transparent md:bg-sky-900/10 md:group-hover:bg-sky-900/40 transition-all duration-500" />

                            {/* Glass Card: Slides up on desktop, static bottom padding on mobile */}
                            <div className="absolute inset-x-3 bottom-3 md:inset-x-4 md:bottom-4 md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-500 z-20">
                                <div className="bg-white/90 backdrop-blur-xl p-5 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border border-white/50 shadow-2xl">
                                    <div className="flex justify-between items-center mb-1 md:mb-3">
                                        <h3 className="text-sky-600 font-black text-base md:text-xl uppercase tracking-tighter">
                                            {item.title}
                                        </h3>
                                        <Maximize2 size={16} className="text-sky-400 hidden md:block" />
                                    </div>
                                    <p className="text-slate-600 text-[10px] md:text-sm leading-relaxed font-medium line-clamp-2 md:line-clamp-none">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>

                            {/* Top Tag - Stays visible */}
                            <div className="absolute top-4 left-4 md:top-6 md:left-6 z-10">
                                <div className="bg-white/90 backdrop-blur-md px-3 py-1 md:px-4 md:py-1.5 rounded-full text-[8px] md:text-[9px] font-black uppercase tracking-widest text-slate-800 shadow-sm border border-white/50">
                                    Facilities
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* --- FOOTER CTA --- */}
                <div className="mt-12 md:mt-16 text-center">
                    <button className="w-full md:w-auto bg-slate-900 hover:bg-sky-600 text-white px-12 py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase tracking-widest text-[10px] md:text-xs transition-all shadow-xl active:scale-95">
                        View Full Gallery
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Gallery;