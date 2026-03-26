import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const navigate = useNavigate();
    return (
        <section className="relative min-h-screen md:h-screen w-full flex items-center justify-center overflow-hidden bg-[#003366] px-4 py-20 md:p-0">
            {/* --- BACKGROUND LAYER --- */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://www.yayskool.com/images/school/standard-public-school-indore-93057596.jpg"
                    className="w-full h-full object-cover opacity-30"
                    alt="Students"
                />
                <div className="absolute inset-0 bg-[#003366]/60" />
            </div>

            {/* --- CONTENT --- */}
            <div className="container mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    {/* Badge */}
                    <span className="inline-block px-5 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-[#ffbf00] text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] mb-8">
                        Session 2026-27 Admissions Open
                    </span>

                    {/* Headline */}
                    <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white leading-[1.1] mb-8 tracking-tighter">
                        Where Every Child <br className="hidden md:block" />
                        <span className="text-[#ffbf00]">
                            Finds Their Color.
                        </span>
                    </h1>

                    {/* Paragraph */}
                    <p className="text-base md:text-lg text-white/80 mb-12 max-w-lg md:max-w-2xl mx-auto font-medium leading-relaxed px-2">
                        Blending global curriculum standards with local values to prepare your child for a bright and successful future.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
                        <button onClick={() => navigate("/admissions")} className="w-full sm:w-auto bg-[#ffbf00] text-[#003366] px-10 py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3 shadow-xl active:scale-95">
                            Apply for Admission
                            <ArrowRight size={18} />
                        </button>

                        <button onClick={() => navigate("/about")} className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/20 px-10 py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3 active:scale-95">
                            Learn More
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* --- BOTTOM GRADIENT --- */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-slate-950 to-transparent z-10" />
        </section>
    );
};

export default Hero;