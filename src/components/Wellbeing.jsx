import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, ShieldCheck, Sun, Sparkles, MoveRight } from 'lucide-react';

const Wellbeing = () => {
    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.3 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
        }
    };

    return (
        <section className="relative py-24 bg-white overflow-hidden">
            {/* Background Accent - Soft Sky Blue Gradient */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-sky-50 to-transparent -z-10" />

            <div className="container mx-auto px-6 lg:px-16">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* --- LEFT: IMAGE COLLAGE (Professional Layered Style) --- */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="relative"
                    >
                        {/* Main Image with Modern Radius */}
                        <div className="relative z-10 rounded-[3.5rem] overflow-hidden shadow-2xl border-[12px] border-white">
                            <img
                                src="https://i.pinimg.com/1200x/d6/67/bb/d667bb8d6cf39985725045e9908959f7.jpg"
                                alt="Yoga and Mindfulness"
                                className="w-full h-[550px] object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>

                        {/* Floating "Zen" Accent */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-10 -right-6 lg:-right-10 z-20 bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-sky-100 border border-sky-50 hidden md:block"
                        >
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-sky-700 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-sky-200">
                                    <Sun size={28} />
                                </div>
                                <div>
                                    <p className="text-2xl font-black text-slate-900 leading-none">Mindful</p>
                                    <p className="text-[10px] uppercase font-bold tracking-widest text-sky-700 mt-2">Daily Practice</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* --- RIGHT: CONTENT & CARDS --- */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
                            <Sparkles className="text-sky-700" size={18} />
                            <h4 className="font-black uppercase tracking-[0.4em] text-[10px] text-sky-600">Student Wellbeing</h4>
                        </motion.div>

                        <motion.h2 variants={itemVariants} className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-[1.1] tracking-tighter">
                            Prioritising <span className="text-sky-700 italic">Emotional</span> & <br /> Physical Health
                        </motion.h2>

                        <motion.p variants={itemVariants} className="text-lg text-slate-500 mb-10 leading-relaxed max-w-xl">
                            Creating a safe space that enhances & enriches our children's emotional health.
                            Our <span className="text-slate-900 font-bold underline decoration-sky-200 decoration-4 underline-offset-4">mindfulness programs</span> and dedicated counseling wing ensure every child feels heard and supported.
                        </motion.p>

                        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="group bg-sky-50 p-6 rounded-3xl border border-sky-100 hover:bg-white hover:shadow-xl hover:shadow-sky-100 transition-all duration-300">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm text-sky-700 group-hover:bg-sky-700 group-hover:text-white transition-all">
                                    <HeartPulse size={24} />
                                </div>
                                <h5 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-2">Holistic Healing</h5>
                                <p className="text-slate-500 text-[11px] leading-tight">Daily mindfulness sessions to build focus and calm.</p>
                            </div>

                            <div className="group bg-slate-50 p-6 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-xl hover:shadow-slate-100 transition-all duration-300">
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm text-sky-700 group-hover:bg-sky-700 group-hover:text-white transition-all">
                                    <ShieldCheck size={24} />
                                </div>
                                <h5 className="font-black text-slate-900 uppercase text-xs tracking-widest mb-2">Safe Environment</h5>
                                <p className="text-slate-500 text-[11px] leading-tight">24/7 campus security and a zero-bullying policy.</p>
                            </div>
                        </motion.div>

                        <motion.button
                            variants={itemVariants}
                            whileHover={{ x: 10 }}
                            className="mt-12 flex items-center gap-4 text-slate-900 font-black text-xs uppercase tracking-widest group"
                        >
                            Explore Our Wellness Program <MoveRight size={20} className="text-sky-700" />
                        </motion.button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Wellbeing;