import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Mail, Phone, ArrowRight, CheckCircle2 } from "lucide-react";

const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.2 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
};

function Admission() {
    const navigate = useNavigate();

    return (
        <section className="py-24 bg-slate-50 overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={containerVariants}
                    className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col lg:flex-row border border-slate-100"
                >
                    {/* --- LEFT SIDE: BRANDING & CONTACT --- */}
                    <div className="lg:w-5/12 p-10 md:p-16 bg-sky-700 text-white flex flex-col justify-center relative">
                        <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-white/5 rounded-full blur-3xl" />

                        <motion.h2
                            variants={itemVariants}
                            className="text-4xl md:text-5xl font-bold mb-6 italic text-[#c5a059] leading-tight"
                        >
                            Join the <br /> Rainbow Family
                        </motion.h2>

                        <motion.p
                            variants={itemVariants}
                            className="opacity-80 mb-10 leading-relaxed text-lg font-light"
                        >
                            Ready to give your child a world-class education? Our admissions team is standing by to help you through every step.
                        </motion.p>

                        <div className="space-y-6">
                            {[
                                { icon: <Phone size={20} />, label: "Call Us", val: "+91 98765 43210" },
                                { icon: <Mail size={20} />, label: "Email Us", val: "admissions@rainbow.edu" }
                            ].map((item, idx) => (
                                <motion.div key={idx} variants={itemVariants} className="flex items-center gap-4">
                                    <div className="bg-white/10 p-3 rounded-xl text-[#c5a059]">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-widest opacity-50 font-bold">{item.label}</p>
                                        <p className="text-base font-semibold">{item.val}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* --- RIGHT SIDE: CALL TO ACTION --- */}
                    <div className="lg:w-7/12 p-10 md:p-20 flex flex-col justify-center items-start bg-white">
                        <motion.div variants={itemVariants} className="space-y-6">
                            <h3 className="text-3xl font-bold text-sky-700">Ready to take the next step?</h3>
                            <p className="text-slate-500 text-lg">
                                Access our online enquiry portal to schedule a campus tour, request fee details, or speak with our academic counselors.
                            </p>

                            <ul className="space-y-4 py-4">
                                {[
                                    "Instant response within 24 hours",
                                    "Personalized campus walkthroughs",
                                    "Detailed curriculum overview"
                                ].map((text, i) => (
                                    <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                                        <CheckCircle2 size={20} className="text-[#c5a059]" /> {text}
                                    </li>
                                ))}
                            </ul>

                            <motion.button
                                onClick={() => navigate('/contact')}
                                whileHover={{ scale: 1.05, backgroundColor: "#c5a059" }}
                                whileTap={{ scale: 0.95 }}
                                className="mt-4 bg-sky-700 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-sm shadow-2xl flex items-center gap-4 group transition-colors"
                            >
                                Open Enquiry Form
                                <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                            </motion.button>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default Admission;