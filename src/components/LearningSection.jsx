import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Microscope, BookOpen, Trophy, ArrowRight, Play, Heart, Star, Sparkles } from 'lucide-react';
import { courses } from '../mock-data/courses';

const LearningSection = () => {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6 lg:px-16">
                <div className="flex flex-col xl:flex-row gap-20 items-start">

                    {/* --- LEFT SECTION: COLLAGE & INTRO (Image 1 Style) --- */}
                    <div className="w-full xl:w-[45%] lg:sticky lg:top-32 h-fit">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            {/* Badge */}
                            <div className="flex items-center gap-2 mb-6">
                                <Sparkles size={16} className="text-[#0056a0]" />
                                <span className="text-[#0056a0] font-bold uppercase tracking-[0.3em] text-[10px]">
                                    Modern Education • Session 2026-27
                                </span>
                            </div>

                            {/* Headline */}
                            <h2 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-tight tracking-tighter mb-8">
    A Place to Learn, <br />
    <span className="text-[#0056a0]">Laugh, & Grow.</span>
</h2>

                            {/* Description */}
                            <p className="text-slate-500 text-lg mb-10 max-w-md font-medium leading-relaxed">
                                Welcome to <span className="text-slate-900 font-bold">Rainbow International Academy</span>, where imagination takes flight and every child's potential is nurtured with global standards.
                            </p>

                            {/* Primary Actions */}
                            <div className="flex flex-wrap gap-4 mb-16">
                                <button onClick={() => navigate("/admissions")} className="bg-slate-900 hover:bg-[#0056a0] text-white px-10 py-5 rounded-2xl font-bold uppercase tracking-widest text-[10px] transition-all shadow-xl active:scale-95 flex items-center gap-3">
                                    Join Us Now <ArrowRight size={16} />
                                </button>
                                <button onClick={() => navigate("/campus")} className="bg-white border-2 border-slate-100 text-slate-600 px-10 py-5 rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:border-[#0056a0] hover:text-[#0056a0] transition-all">
                                    Our Activities
                                </button>
                            </div>

                            {/* --- MODERN COLLAGE DESIGN --- */}
                            <div className="relative w-full aspect-[4/3] md:aspect-video lg:aspect-square xl:aspect-auto xl:h-[450px]">

                                {/* Background "Window" Image */}
                                <motion.div
                                    whileHover={{ y: -5 }}
                                    className="absolute top-0 right-0 w-[80%] h-[80%] rounded-[4rem] overflow-hidden shadow-xl z-10 border-8 border-white"
                                >
                                    <img
                                        src="https://i.pinimg.com/736x/87/ed/97/87ed97f8fa43f4f1a595fe7e11a363c0.jpg"
                                        className="w-full h-full object-cover transition-transform duration-700"
                                        alt="Kids playing"
                                    />
                                </motion.div>

                                {/* Foreground "Accent" Image */}
                                <motion.div
                                    initial={{ x: -50, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.3, duration: 0.8 }}
                                    className="absolute bottom-0 left-0 w-[60%] h-[65%] rounded-[3.5rem] overflow-hidden shadow-xl z-20 border-8 border-white"
                                >
                                    <img src="https://i.pinimg.com/736x/16/f3/68/16f368bf408ec707722a73dad9ab5d07.jpg"

                                        className="w-full h-full object-cover"
                                        alt="Nature class"
                                    />
                                </motion.div>

                                {/* Modern Badge */}
                                <div className="absolute -bottom-6 -right-6 bg-[#0056a0] text-white p-8 rounded-[2.5rem] shadow-xl z-40 hidden xl:block">
                                    <p className="text-4xl font-bold leading-none uppercase">CBSE</p>
                                    <p className="text-[9px] font-bold uppercase tracking-widest mt-2">Affiliated Curriculum</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* --- RIGHT SECTION: CURRICULUM CARDS (Image 2 Style) --- */}
                    <div className="w-full xl:w-[55%]">
                        <div className="mb-12 border-l-4 border-[#0056a0] pl-8">
                            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">What We Teach Our Kids?</h3>
                            <p className="text-slate-500 max-w-lg text-sm leading-relaxed">
                                From music and science to sports and exploration, each class offers fun,
                                hands-on activities that support your child's growth and development.
                            </p>
                        </div>

                        {/* THE GRID */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {courses.map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    whileHover={{ y: -10 }}
                                    className="bg-slate-50 shadow-sm rounded-[3rem] p-3 border border-slate-100 group transition-all duration-500 hover:bg-white hover:shadow-xl"
                                >
                                    {/* Card Image Area */}
                                    <div className="h-56 relative overflow-hidden rounded-[2.5rem] mb-6">
                                        <img src={item.img} className="w-full h-full object-cover transition-transform duration-700" alt={item.title} />
                                        <div className="absolute top-4 left-4 bg-white px-4 py-1.5 rounded-full text-[9px] font-bold uppercase text-[#0056a0] shadow-sm">
                                            {item.category}
                                        </div>
                                    </div>

                                    {/* Card Text Content */}
                                    <div className="px-5 pb-5 text-center">
                                        <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4 text-[#0056a0] group-hover:bg-[#0056a0] group-hover:text-white transition-all">
                                            {item.icon}
                                        </div>
                                        <h4 className="text-xl font-bold text-slate-900 mb-2 leading-tight">{item.title}</h4>
                                        <div className="flex items-center justify-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">
                                            <span className="flex items-center gap-1"><Heart size={10} className="text-[#0056a0]" /> Duration: 8 Weeks</span>
                                            <span className="text-[#0056a0]">Age: {item.age}</span>
                                        </div>
                                        <button onClick={() => navigate("/academics")} className="w-full py-4 rounded-2xl bg-white text-[#0056a0] font-bold text-xs uppercase tracking-widest border border-slate-100 hover:bg-[#0056a0] hover:text-white transition-all">
                                            View Details
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default LearningSection;