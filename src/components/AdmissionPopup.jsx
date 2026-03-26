import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, GraduationCap, Phone, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AdmissionForm from './AdmissionForm';

const AdmissionPopup = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [step, setStep] = useState('info'); // 'info' or 'form'
    const navigate = useNavigate();

    useEffect(() => {
        // Show every time on fresh visit/refresh as per user request
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 2000); // Slightly faster show
        return () => clearTimeout(timer);
    }, []);

    const handleClose = () => {
        setIsVisible(false);
        // Reset step for next time
        setTimeout(() => setStep('info'), 500);
    };

    const handleApplyNow = () => {
        setStep('form');
    };

    return (
        <AnimatePresence mode="wait">
            {isVisible && (
                <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
                    />

                    {/* Modal Content */}
                    <motion.div 
                        key={step}
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className={`relative bg-white w-full ${step === 'info' ? 'max-w-md' : 'max-w-3xl'} rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100 flex flex-col`}
                    >
                        {/* Close Button */}
                        <button 
                            onClick={handleClose}
                            className="absolute top-5 right-5 p-2 text-slate-400 hover:text-slate-900 transition-colors z-[2100] bg-slate-50 rounded-full"
                        >
                            <X size={20} />
                        </button>

                        {step === 'info' ? (
                            <div className="p-8 md:p-10 text-center">
                                {/* Compact Icon */}
                                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-transform">
                                    <GraduationCap size={32} className="text-[#0056a0]" />
                                </div>

                                {/* Text */}
                                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mb-2">
                                    Admissions Open
                                </h2>
                                <p className="text-[#0056a0] font-bold uppercase tracking-widest text-[10px] mb-4">
                                    Nursery to 8th Standard | 2026–27
                                </p>
                                
                                <div className="bg-[#ffbf00]/10 border border-[#ffbf00]/20 rounded-2xl p-4 mb-6">
                                    <p className="text-[#003366] font-bold text-xs uppercase tracking-tight">
                                        Admission Fees & School Kit FREE!
                                    </p>
                                </div>

                                <p className="text-sm text-slate-500 mb-8 leading-relaxed font-medium px-4">
                                    "Where Every Colour Shines..." <br />
                                    Nurturing <span className="text-[#0056a0] font-bold">Academic Excellence</span> & Strong Values.
                                </p>

                                {/* Features pill */}
                                <div className="inline-flex items-center gap-4 bg-slate-50 px-5 py-2.5 rounded-full mb-8 border border-slate-100">
                                    <div className="flex items-center gap-1.5 text-slate-600 font-bold uppercase tracking-widest text-[9px]">
                                        <CheckCircle2 size={12} className="text-[#0056a0]" /> CBSE Curriculum
                                    </div>
                                    <div className="w-px h-3 bg-slate-200" />
                                    <div className="flex items-center gap-1.5 text-slate-600 font-bold uppercase tracking-widest text-[9px]">
                                        <CheckCircle2 size={12} className="text-[#0056a0]" /> English Medium
                                    </div>
                                </div>

                                {/* Buttons - Stacked for beauty */}
                                <div className="flex flex-col gap-3">
                                    <button 
                                        onClick={handleApplyNow}
                                        className="w-full bg-[#0056a0] text-white py-4 rounded-xl font-bold uppercase tracking-widest text-[10px] shadow-lg shadow-blue-900/10 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
                                    >
                                        <GraduationCap size={16} className="group-hover:translate-x-1 transition-transform" />
                                        Apply Now
                                    </button>
                                    <button 
                                        onClick={() => { handleClose(); navigate('/contact'); }}
                                        className="w-full bg-white text-slate-900 border border-slate-200 py-4 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                                    >
                                        <Phone size={16} />
                                        Book Campus Visit
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="p-0 overflow-y-auto max-h-[90vh]">
                                <AdmissionForm isPopup={true} />
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default AdmissionPopup;
