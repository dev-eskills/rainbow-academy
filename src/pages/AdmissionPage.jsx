import React from 'react';
import { motion } from 'framer-motion';
import {
    ClipboardList,
    Users,
    MapPin,
    CheckCircle,
    FileText,
    Clock,
    HelpCircle,
    Download
} from 'lucide-react';
import Admission from './Admission';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const AdmissionPage = () => {
    return (
        <div className="bg-white">
            {/* --- PAGE HEADER --- */}
            <section className="bg-sky-700 py-16 md:py-24 text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <img src="https://www.transparenttextures.com/patterns/cubes.png" alt="pattern" />
                </div>
                <div className="container mx-auto px-6 text-center relative z-10">
                    <motion.h4
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="text-[#c5a059] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-sm mb-4"
                    >
                        Admissions 2026-27
                    </motion.h4>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-6xl font-bold italic leading-tight"
                    >
                        Begin Your Child's <span className="text-[#c5a059] not-italic">Journey</span>
                    </motion.h1>
                </div>
            </section>

            {/* --- THE ADMISSION STEPS (TIMELINE) --- */}
            <section className="py-16 md:py-24 container mx-auto px-6">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-sky-700">The 4-Step Process</h2>
                    <div className="h-1 w-16 md:w-20 bg-[#c5a059] mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
                    {/* Vertical Connector Line (Mobile) / Horizontal (Desktop) */}
                    <div className="hidden md:block absolute top-1/4 left-0 w-full h-0.5 bg-slate-100 -z-10"></div>
                    <div className="md:hidden absolute left-1/2 top-0 w-0.5 h-full bg-slate-100 -translate-x-1/2 -z-10"></div>

                    {[
                        { step: "01", icon: <ClipboardList />, title: "Online Inquiry", desc: "Submit the digital enquiry form with basic details." },
                        { step: "02", icon: <Users />, title: "Interaction", desc: "A friendly interaction with the child and parents." },
                        { step: "03", icon: <MapPin />, title: "Campus Tour", desc: "Explore our labs, library, and sports infrastructure." },
                        { step: "04", icon: <CheckCircle />, title: "Registration", desc: "Finalize documents and secure the admission." }
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
                            className="bg-white p-6 md:p-8 rounded-[2rem] md:rounded-3xl border border-slate-100 shadow-xl hover:shadow-2xl transition-all text-center group relative"
                        >
                            <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-sky-700 text-white flex items-center justify-center mx-auto mb-5 md:mb-6 group-hover:bg-[#c5a059] transition-colors duration-500 shadow-lg">
                                {item.icon}
                            </div>
                            <span className="text-[10px] md:text-xs font-black text-[#c5a059] uppercase tracking-widest">Step {item.step}</span>
                            <h3 className="text-lg md:text-xl font-bold text-sky-700 mt-2 mb-2 md:mb-3">{item.title}</h3>
                            <p className="text-xs md:text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* --- DOCUMENTATION CHECKLIST --- */}
            <section className="py-16 md:py-20 bg-slate-50">
                <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                        <h2 className="text-3xl md:text-4xl font-bold text-sky-700 mb-8 text-center lg:text-left">Documentation Required</h2>
                        <div className="space-y-3 md:space-y-4">
                            {[
                                "Original Birth Certificate of the child.",
                                "Latest Progress Report from the previous school.",
                                "Transfer Certificate (TC) from the previous school.",
                                "6 Passport-sized photographs of the child.",
                                "Aadhar Card copies of Child and Parents.",
                                "Vaccination/Medical fitness certificate."
                            ].map((doc, i) => (
                                <div key={i} className="flex items-start gap-4 bg-white p-4 rounded-xl shadow-sm border-l-4 border-[#c5a059]">
                                    <FileText className="text-sky-700 shrink-0 mt-0.5" size={18} />
                                    <span className="text-sm md:text-base text-slate-700 font-medium">{doc}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Prospectus CTA */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
                        className="bg-sky-700 p-8 md:p-12 rounded-[2.5rem] md:rounded-[3rem] text-white text-center relative overflow-hidden shadow-2xl"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-5"><Clock size={150} /></div>
                        <h3 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">Download Prospectus</h3>
                        <p className="text-sm md:text-lg opacity-70 mb-8 font-light leading-relaxed">Get a detailed look into our curriculum, fee structure, and school policies.</p>
                        <button className="bg-[#c5a059] hover:bg-white hover:text-sky-700 text-white px-8 py-4 rounded-full font-bold transition-all flex items-center gap-3 mx-auto shadow-xl uppercase tracking-widest text-xs">
                            DOWNLOAD PDF <Download size={18} />
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* --- ADMISSION FORM SECTION --- */}
            <section id="apply-now" className="py-16 md:py-24 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-10 md:mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-sky-700">Online Enquiry Form</h2>
                        <p className="text-sm md:text-base text-slate-500 mt-2">Fill the form below and our counselor will call you back.</p>
                    </div>
                    {/* Ensure Admission component itself is responsive */}
                    <div className="max-w-5xl mx-auto">
                        <Admission />
                    </div>
                </div>
            </section>

            {/* --- FAQ SECTION --- */}
            <section className="py-16 md:py-20 bg-slate-50 border-t border-slate-100">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="flex flex-col md:flex-row items-center gap-4 mb-10 md:mb-12 text-center md:text-left">
                        <div className="p-3 bg-white rounded-2xl shadow-sm">
                            <HelpCircle size={32} className="text-[#c5a059]" />
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-sky-700">Admission FAQs</h2>
                    </div>
                    <div className="space-y-6 md:space-y-8">
                        {[
                            { q: "What is the age criteria for Nursery?", a: "The child should be 3+ years as of March 31st of the admission year." },
                            { q: "Is there an entrance test for Primary classes?", a: "We conduct a basic interaction/assessment for Class I onwards to understand the child's foundation." },
                            { q: "Do you provide school transport?", a: "Yes, we have a fleet of GPS-enabled buses covering all major routes in Indore." }
                        ].map((faq, i) => (
                            <div key={i} className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-100">
                                <h4 className="text-base md:text-lg font-bold text-sky-700 mb-2 flex gap-2">
                                    <span className="text-[#c5a059]">Q:</span> {faq.q}
                                </h4>
                                <p className="text-sm md:text-base text-slate-600 leading-relaxed flex gap-2">
                                    <span className="text-sky-700 font-bold">A:</span> {faq.a}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AdmissionPage;