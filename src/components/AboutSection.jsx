import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Target, Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { services } from '../mock-data/services';

const AboutSection = () => {
    const navigate = useNavigate();
    
    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.3 }
        }
    };

    const fadeInUp = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
        }
    };

    const imageVariants = {
        hidden: { opacity: 0, scale: 0.9, rotate: -2 },
        visible: {
            opacity: 1,
            scale: 1,
            rotate: 0,
            transition: { duration: 1, ease: "easeOut" }
        }
    };

    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-6 lg:px-16">

                {/* --- HEADER SECTION --- */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={containerVariants}
                    className="text-center mb-20"
                >
                    <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 mb-4">
                        <Sparkles size={16} className="text-[#0056a0]" />
                        <h4 className="text-[#0056a0] font-bold uppercase tracking-[0.4em] text-[10px]">Indore's Premier Academy</h4>
                    </motion.div>
                    <motion.h2 variants={fadeInUp} className="text-4xl md:text-6xl font-bold text-slate-900 leading-none tracking-tighter">
                        Nurturing Excellence, <br />
                        <span className="text-[#0056a0]">Inspiring Futures.</span>
                    </motion.h2>
                </motion.div>

                {/* --- INTRO & VISION --- */}
                <div className="flex flex-col lg:flex-row gap-16 items-center mb-32">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={containerVariants}
                        className="w-full lg:w-3/5"
                    >
                        <motion.h3 variants={fadeInUp} className="text-2xl md:text-3xl font-bold text-slate-800 mb-8 leading-tight">
                            Welcome to the New <br />Era of Learning.
                        </motion.h3>
                        <motion.p variants={fadeInUp} className="text-slate-500 text-lg leading-relaxed mb-8 font-medium">
                            At <span className="text-slate-900 font-bold">Rainbow International Academy</span>, we are committed to providing a holistic educational experience that integrates traditional values with global technological standards.
                        </motion.p>

                        {/* Vision & Mission Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <motion.div
                                variants={fadeInUp}
                                whileHover={{ y: -5 }}
                                className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100"
                            >
                                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm text-[#0056a0]">
                                    <Target size={24} />
                                </div>
                                <h4 className="font-bold text-[#0056a0] uppercase tracking-widest text-xs mb-3">Our Mission</h4>
                                <p className="text-sm text-slate-600 leading-relaxed font-medium">To provide quality education that fosters intellectual curiosity and social responsibility.</p>
                            </motion.div>

                            <motion.div
                                variants={fadeInUp}
                                whileHover={{ y: -5 }}
                                className="p-8 bg-[#0056a0] rounded-[2.5rem] text-white shadow-xl"
                            >
                                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-white">
                                    <Lightbulb size={24} />
                                </div>
                                <h4 className="font-bold text-[#ffbf00] uppercase tracking-widest text-xs mb-3">Our Vision</h4>
                                <p className="text-sm text-white/90 leading-relaxed font-medium">To be a leading global institution recognized for creating the innovators of tomorrow.</p>
                            </motion.div>
                        </div>
                        
                        {/* Action Button */}
                        <motion.button
                            variants={fadeInUp}
                            onClick={() => navigate("/about")}
                            className="mt-10 bg-slate-900 hover:bg-[#0056a0] text-white px-10 py-5 rounded-2xl font-bold uppercase tracking-widest text-[10px] transition-all shadow-xl active:scale-95 flex items-center gap-3"
                        >
                            Learn More About Us <ArrowRight size={16} />
                        </motion.button>
                    </motion.div>

                    {/* Animated Image Frame */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={imageVariants}
                        className="w-full lg:w-2/5 relative"
                    >
                        <div className="absolute inset-0 bg-[#0056a0] rounded-[3rem] translate-x-4 translate-y-4 -z-10 opacity-10" />
                        <div className="relative rounded-[3rem] overflow-hidden border-8 border-white shadow-xl">
                            <img
                                src="https://i.pinimg.com/736x/d1/18/66/d11866060740b0a32b219dc3581caaeb.jpg"
                                alt="School Campus"
                                className="w-full h-[550px] object-cover transition-transform duration-1000"
                            />
                        </div>
                    </motion.div>
                </div>

                {/* --- SERVICES SECTION --- */}
                <div className="pt-20 border-t border-slate-100">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={containerVariants}
                        className="grid grid-cols-1 md:grid-cols-3 gap-10"
                    >
                        {services.map((service, index) => (
                            <motion.div
                                key={index}
                                variants={fadeInUp}
                                whileHover={{ y: -15 }}
                                className="group p-10 rounded-[3rem] bg-white border border-slate-50 hover:shadow-2xl hover:shadow-[#0056a0]/10 transition-all duration-500"
                            >
                                <div className="w-20 h-20 bg-slate-50 text-[#0056a0] rounded-[2rem] flex items-center justify-center mb-8 group-hover:bg-[#0056a0] group-hover:text-white transition-all duration-500 shadow-sm">
                                    {React.cloneElement(service.icon, { size: 32 })}
                                </div>
                                <h5 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">{service.title}</h5>
                                <p className="text-slate-500 text-sm leading-relaxed font-medium">{service.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

export default AboutSection;