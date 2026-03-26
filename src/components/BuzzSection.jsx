import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Trophy, Microscope, BookOpen, Music, Calendar, Share2, Plus } from 'lucide-react';
import { events } from '../mock-data/events';

const BuzzSection = () => {
    const [activeEvent, setActiveEvent] = useState(events[0]);

    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6 lg:px-16">

                {/* --- HEADER --- */}
                <div className="flex flex-col lg:flex-row gap-12 items-stretch">

                    {/* --- LEFT: DYNAMIC FEATURED IMAGE --- */}
                    <div className="w-full lg:w-2/3 relative h-[500px] lg:h-[650px] group overflow-hidden rounded-[3rem] shadow-2xl">
                        <AnimatePresence mode="wait">
                            <motion.img
                                key={activeEvent.id}
                                initial={{ scale: 1.2, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 1.1, opacity: 0 }}
                                transition={{ duration: 0.8 }}
                                src={activeEvent.img}
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                        </AnimatePresence>

                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10" />

                        <div className="absolute bottom-12 left-12 z-20 text-white max-w-lg">
                            <motion.div
                                key={activeEvent.id + 'content'}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 }}
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="bg-sky-700 p-2 rounded-xl">{activeEvent.icon}</span>
                                    <span className="text-xs font-black uppercase tracking-widest">{activeEvent.category}</span>
                                </div>
                                <h3 className="text-3xl md:text-5xl font-black mb-4 leading-none">{activeEvent.title}</h3>
                                <p className="text-slate-300 text-sm mb-8 line-clamp-2">{activeEvent.desc}</p>
                                <button className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-sky-700 hover:text-white transition-all">
                                    Read Full Story
                                </button>
                            </motion.div>
                        </div>
                    </div>

                    {/* --- RIGHT: INTERACTIVE LIST (Ticker Style) --- */}
                    <div className="w-full lg:w-1/3 flex flex-col gap-4">
                        {events.map((ev) => (
                            <div
                                key={ev.id}
                                onMouseEnter={() => setActiveEvent(ev)}
                                className={`p-8 rounded-[2.5rem] cursor-pointer transition-all duration-500 flex flex-col justify-between h-1/3 border ${activeEvent.id === ev.id
                                        ? 'bg-sky-700 border-sky-700 text-white shadow-xl shadow-sky-200 -translate-x-4'
                                        : 'bg-slate-50 border-slate-100 text-slate-900 hover:bg-sky-50 hover:border-sky-200'
                                    }`}
                            >
                                <div className="flex justify-between items-start">
                                    <span className={`text-[10px] font-black uppercase tracking-widest ${activeEvent.id === ev.id ? 'text-white' : 'text-sky-700'}`}>
                                        {ev.date}
                                    </span>
                                    {activeEvent.id === ev.id ? <Share2 size={16} /> : <Plus size={16} />}
                                </div>

                                <h4 className={`text-xl font-black leading-tight mt-4 ${activeEvent.id === ev.id ? 'text-white' : 'text-slate-900'}`}>
                                    {ev.title}
                                </h4>

                                <div className={`flex items-center gap-2 mt-4 text-[10px] font-bold uppercase transition-all ${activeEvent.id === ev.id ? 'opacity-100' : 'opacity-0'}`}>
                                    Explore <ArrowRight size={14} />
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

                {/* --- FOOTER CTA --- */}
                <div className="mt-16 flex justify-center">
                    <button className="flex items-center gap-4 text-slate-400 font-black uppercase text-xs tracking-[0.3em] hover:text-sky-700 transition-colors group">
                        Enter The Full Media Center <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                </div>

            </div>
        </section>
    );
};

export default BuzzSection;