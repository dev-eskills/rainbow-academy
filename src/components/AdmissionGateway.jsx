import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { ClipboardCheck, CalendarDays, MapPin, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import { steps } from '../mock-data/steps';

const AdmissionGateway = () => {
    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Background Decorative Element */}
            <div className="absolute top-0 right-0 w-1/4 h-full bg-slate-50 -skew-x-6 translate-x-1/2 -z-0" />

            <div className="container mx-auto px-6 lg:px-16 relative z-10">
                <div className="grid lg:grid-cols-2 gap-20 items-center">

                    {/* --- LEFT: CONTENT --- */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <Sparkles className="text-[#0056a0]" size={20} />
                            <h4 className="text-[#0056a0] font-bold uppercase tracking-[0.4em] text-[10px]">
                                Admissions Open 2026-27
                            </h4>
                        </div>

                        <h2 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[0.95] tracking-tighter mb-8">
                            Join the <br />
                            <span className="text-[#0056a0]">Modern Vision.</span>
                        </h2>

                        <p className="text-slate-500 text-lg mb-10 leading-relaxed max-w-lg font-medium">
                            We've refined our admission process to be as <span className="text-slate-900 font-bold">effortless and transparent</span> as possible. Our goal is to find the perfect synergy between your child's curiosity and our innovative learning ecosystem.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center gap-6">
                            <NavLink
                                to="/admissions"
                                className="w-full sm:w-auto bg-[#0056a0] text-white px-10 py-5 rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-4 group hover:bg-[#003366] transition-all shadow-xl active:scale-95"
                            >
                                Admission Process <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
                            </NavLink>
                            <div className="flex flex-col">
                                <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">Enrollment status</span>
                                <span className="text-[#0056a0] font-bold text-xs uppercase animate-pulse">● Accepting Applications</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* --- RIGHT: THE STEPS --- */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:translate-y-6">
                        {steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.5 }}
                                className={`p-10 rounded-[2.5rem] border border-slate-100 transition-all duration-500 group shadow-lg hover:shadow-2xl hover:shadow-[#0056a0]/10 ${i % 2 !== 0 ? 'md:translate-y-12' : ''}`}
                            >
                                <div className="w-14 h-14 rounded-2xl bg-slate-50 text-[#0056a0] flex items-center justify-center mb-8 shadow-sm group-hover:bg-[#0056a0] group-hover:text-white transition-all duration-300">
                                    {React.cloneElement(step.icon, { size: 24 })}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">{step.title}</h3>
                                <p className="text-sm text-slate-500 leading-relaxed font-medium">
                                    {step.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AdmissionGateway;