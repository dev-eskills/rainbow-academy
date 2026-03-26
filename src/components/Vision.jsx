import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Heart, Award, Sparkles } from 'lucide-react';

function Vision() {
    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
        }
    };

    return (
        <section className="py-24 bg-slate-50/50 overflow-hidden">
            <div className="container mx-auto px-6 lg:px-16">
                <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* --- LEFT: ASYMMETRIC IMAGE DESIGN --- */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                        className="relative"
                    >
                        {/* Decorative Background Element */}
                        <div className="absolute -top-12 -left-12 w-64 h-64 bg-sky-100 rounded-full blur-3xl opacity-60 -z-10" />

                        {/* Main Image with Modern Border */}
                        <div className="relative group">
                            <div className="absolute inset-0 bg-sky-700 rounded-[3rem] translate-x-4 translate-y-4 -z-10 transition-transform group-hover:translate-x-6 group-hover:translate-y-6 duration-500" />
                            <img
                                src="https://i.pinimg.com/736x/00/d7/29/00d7294e25073d9d1899e4f52e014b32.jpg"
                                className="rounded-[3rem] shadow-2xl w-full object-cover h-[500px] border-4 border-white"
                                alt="Our Mission"
                            />

                            {/* Floating Glassmorphism Badge */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute -bottom-8 -right-4 md:right-10 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl flex items-center gap-5 border border-white/50"
                            >
                                <div className="bg-sky-700 p-4 rounded-2xl text-white shadow-lg shadow-sky-200">
                                    <Award size={28} />
                                </div>
                                <div>
                                    <p className="text-2xl font-black text-slate-900 leading-none">20+ Years</p>
                                    <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-sky-600 mt-1">Global Educational Trust</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* --- RIGHT: CONTENT SECTION --- */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeInUp}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <Sparkles className="text-sky-700" size={20} />
                            <span className="text-sky-700 font-black uppercase tracking-[0.3em] text-xs">Our Visionary Approach</span>
                        </div>

                        <h2 className="text-4xl lg:text-5xl font-black text-slate-900 mb-8 leading-[1.1]">
                            Creating Happy Learners <br />
                            <span className="text-sky-700">Through Innovation</span>
                        </h2>

                        <p className="text-slate-600 text-lg leading-relaxed mb-10 border-l-4 border-sky-100 pl-8">
                            We follow a <span className="text-slate-900 font-bold">"Child-First"</span> philosophy. Our curriculum is designed to spark curiosity,
                            encourage critical thinking, and build a strong moral foundation. We don't just
                            teach; <span className="italic text-sky-600">we inspire the leaders of tomorrow.</span>
                        </p>

                        {/* Checklist Grid for better scannability */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-8">
                            {[
                                'Smart Digital Classrooms',
                                'International Sports Standards',
                                'Focus on STEM & Arts',
                                'Value-Based Education'
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    whileHover={{ x: 5 }}
                                    className="flex items-center gap-4 group cursor-default"
                                >
                                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sky-50 flex items-center justify-center group-hover:bg-sky-700 transition-colors duration-300">
                                        <CheckCircle2 className="text-sky-700 group-hover:text-white transition-colors" size={18} />
                                    </div>
                                    <span className="font-bold text-slate-700 text-sm tracking-tight">{item}</span>
                                </motion.div>
                            ))}
                        </div>

                        {/* Action Button */}
                        <div className="mt-12">
                            <button className="bg-slate-900 hover:bg-sky-600 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all shadow-xl active:scale-95">
                                Discover Our Strategy
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

export default Vision;