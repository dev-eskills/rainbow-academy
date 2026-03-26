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
import AdmissionForm from '../components/AdmissionForm';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const AdmissionPage = () => {
    return (
        <div className="bg-white">
            {/* --- PAGE HEADER --- */}
            <section className="bg-[#0056a0] py-16 md:py-24 text-white relative overflow-hidden">
                <div className="container mx-auto px-6 text-center relative z-10">
                    <motion.h4
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="text-[#ffbf00] font-bold uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-sm mb-4"
                    >
                        Admissions 2026-27
                    </motion.h4>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        className="text-3xl md:text-6xl font-bold leading-tight uppercase tracking-tight"
                    >
                        Admissions Open <br />
                        <span className="text-[#ffbf00]">NURSERY TO 8TH</span>
                    </motion.h1>
                    <p className="mt-4 text-sm md:text-xl font-medium opacity-90 uppercase tracking-[0.2em]">"Where Every Colour Shines..."</p>
                </div>
            </section>

            {/* --- THE ADMISSION STEPS (TIMELINE) --- */}
            <section className="py-16 md:py-24 container mx-auto px-6">
                <div className="bg-amber-50 border-2 border-amber-200 rounded-[2.5rem] p-8 md:p-12 text-center mb-16 shadow-2xl shadow-amber-900/5">
                    <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 tracking-tighter">ADMISSION FEES & <br className="md:hidden" /> SCHOOL KIT FREE!</h2>
                    <p className="text-amber-700 font-bold uppercase tracking-widest text-xs md:text-sm">Knowledge • Character • Excellence</p>
                </div>

                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">The Academy Experience</h2>
                    <p className="text-sky-600 font-bold uppercase tracking-widest text-[10px] mt-2">Expert Team from Indore & Ujjain</p>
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
                        <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-8 text-center lg:text-left uppercase tracking-tight">Why Choose Us?</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                "Run by a Renowned Education Society (ENSE)",
                                "Quality & Value Based Education",
                                "Experienced, Trained & Dedicated Teachers",
                                "Modern Academic & Learning Environment",
                                "Affordable Fees Structure",
                                "Expert Team from Indore & Ujjain",
                                "School Based On CBSE Curriculum",
                                "English Medium Education"
                            ].map((doc, i) => (
                                <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 group hover:border-sky-500 transition-all">
                                    <CheckCircle className="text-sky-600 shrink-0 group-hover:scale-110 transition-transform" size={20} />
                                    <span className="text-[13px] text-slate-700 font-bold uppercase tracking-tight">{doc}</span>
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
            <section id="apply-form" className="py-16 md:py-24 bg-white scroll-mt-24">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center mb-10 md:mb-12">
                        <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight uppercase">Online Enquiry Form</h2>
                        <p className="text-sm md:text-base text-slate-500 mt-2 font-medium">Fill the form below and our counselor will call you back.</p>
                    </div>
                    <div className="max-w-4xl mx-auto">
                        <AdmissionForm />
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