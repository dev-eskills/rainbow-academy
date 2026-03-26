import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const navigate = useNavigate();
    return (
        <section className="relative min-h-screen md:h-screen w-full flex items-center justify-center overflow-hidden bg-slate-900 px-4 py-20 md:p-0">
            {/* --- BACKGROUND LAYER --- */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://www.yayskool.com/images/school/standard-public-school-indore-93057596.jpg"
                    className="w-full h-full object-cover opacity-50 scale-110"
                    alt="Students"
                />
                {/* Optimized Gradient for mobile readability */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-950" />
            </div>

            {/* --- CONTENT --- */}
            <div className="container mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto text-center"
                >
                    {/* Badge: Hidden on very small screens or made smaller */}
                    <span className="inline-block px-4 py-1.5 rounded-full bg-sky-500/20 backdrop-blur-md border border-sky-400/30 text-sky-300 text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mb-6">
                        Indore's Premier Global School
                    </span>

                    {/* Headline: Fluid sizing (text-4xl on mobile, text-8xl on desktop) */}
                    <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white leading-[1.1] mb-6 tracking-tighter">
                        Where Every Child <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500 italic">
                            Finds Their Color.
                        </span>
                    </h1>

                    {/* Paragraph: Reduced size and width on mobile */}
                    <p className="text-base md:text-xl text-slate-300 mb-10 max-w-lg md:max-w-2xl mx-auto font-medium leading-relaxed px-2">
                        Blending global curriculum standards with local values to prepare your child for the world of 2030.
                    </p>

                    {/* Buttons: Stacked on mobile, side-by-side on desktop */}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-8">
                        <button onClick={() => navigate("/contact")} className="w-full sm:w-auto bg-white text-slate-900 px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-3 shadow-xl active:scale-95">
                            Apply Now 2026
                            <ArrowRight size={18} />
                        </button>

                        <button onClick={() => navigate("/about")} className="w-full sm:w-auto flex items-center justify-center gap-3 text-white font-bold uppercase tracking-widest text-xs py-4 group active:opacity-70">
                            <PlayCircle size={32} className="text-sky-400 group-hover:scale-110 transition-transform" />
                            Watch Our Story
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