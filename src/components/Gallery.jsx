import React from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { galleryItems } from '../mock-data/gallery';

function Gallery() {
    const navigate = useNavigate();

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
                            <Sparkles className="text-[#0056a0]" size={18} />
                            <span className="text-[#0056a0] font-bold uppercase tracking-[0.4em] text-[10px]">Visual Journey</span>
                        </motion.div>
                        <h2 className="text-4xl md:text-6xl font-bold text-slate-900 leading-none tracking-tighter">
                            Life at <span className="text-[#0056a0]">Rainbow.</span>
                        </h2>
                    </div>
                </div>

                {/* --- RESPONSIVE BENTO GRID --- */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 md:h-[750px]">
                    {galleryItems.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.6 }}
                            viewport={{ once: true }}
                            className={`rounded-[2rem] md:rounded-[3rem] overflow-hidden group relative shadow-lg border-2 md:border-4 border-white ${item.gridClass}`}
                        >
                            <img
                                src={item.img}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                alt={item.title}
                            />

                            {/* --- MOBILE-FRIENDLY OVERLAY --- */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Info Card */}
                            <div className="absolute inset-x-4 bottom-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 z-20">
                                <div className="bg-white/95 p-6 rounded-[2rem] shadow-xl border border-white/50">
                                    <h3 className="text-[#0056a0] font-bold text-lg uppercase tracking-tight mb-2">
                                        {item.title}
                                    </h3>
                                    <p className="text-slate-600 text-xs leading-relaxed font-medium">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>

                            {/* Top Tag */}
                            <div className="absolute top-4 left-4 md:top-6 md:left-6 z-10">
                                <div className="bg-white/90 px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest text-[#0056a0] shadow-sm border border-white/50">
                                    Academy Lifecycle
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* --- FOOTER CTA --- */}
                <div className="mt-12 md:mt-16 text-center">
                    <button onClick={() => navigate("/campus")} className="w-full md:w-auto bg-[#0056a0] hover:bg-[#003366] text-white px-12 py-4 md:py-5 rounded-xl md:rounded-2xl font-bold uppercase tracking-widest text-[10px] md:text-xs transition-all shadow-xl active:scale-95">
                        View Full Gallery
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Gallery;