import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { levels } from '../mock-data/levels';

const Curriculum = () => (
    <section className="py-24 bg-[#fcfdfe]">
        <div className="container mx-auto px-6 lg:px-16">

            {/* --- SECTION HEADER --- */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                <div className="max-w-2xl">
                    <div className="flex items-center gap-2 mb-4">
                        <Sparkles size={16} className="text-sky-700" />
                        <h4 className="text-sky-600 font-black tracking-[0.4em] uppercase text-[10px]">Academic Excellence</h4>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-none tracking-tighter">
                        Nurturing <br />
                        <span className="text-sky-700">Independent Thinkers.</span>
                    </h2>
                </div>
                <p className="text-slate-500 max-w-xs text-sm leading-relaxed font-medium">
                    Our multi-stage curriculum is designed to evolve alongside your child, from their first steps to global leadership.
                </p>
            </div>

            {/* --- STAGGERED GRID --- */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {levels.map((lvl, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.6 }}
                        className={`group cursor-pointer ${lvl.offset}`}
                    >
                        {/* Image Container with Custom Shape */}
                        <div className="relative h-80 overflow-hidden rounded-[3rem] mb-6 shadow-2xl shadow-slate-200">
                            <img
                                src={lvl.img}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                                alt={lvl.title}
                            />
                            {/* Overlay Badge */}
                            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-2xl shadow-sm text-[9px] font-black uppercase tracking-widest text-sky-600">
                                {lvl.category}
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="px-2">
                            <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-sky-600 transition-colors">
                                {lvl.title}
                            </h3>
                            <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
                                {lvl.desc}
                            </p>

                            <button className="flex items-center gap-3 text-sky-600 font-black text-[10px] uppercase tracking-[0.2em] group-hover:gap-5 transition-all border-b-2 border-sky-100 pb-1">
                                Learn More <ArrowRight size={14} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* --- SUBTLE BACKGROUND ACCENT --- */}
            <div className="mt-24 text-center">
                <div className="inline-flex items-center gap-4 py-2 px-6 rounded-full bg-sky-50 text-sky-600 text-xs font-bold uppercase tracking-widest border border-sky-100">
                    Explore our 2026 Academic Calendar
                </div>
            </div>
        </div>
    </section>
);

export default Curriculum;