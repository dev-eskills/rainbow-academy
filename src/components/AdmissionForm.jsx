import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2 } from 'lucide-react';

const AdmissionForm = ({ isPopup = false }) => {
    const [formData, setFormData] = useState({
        branch: '',
        studentClass: '',
        studentName: '',
        fatherName: '',
        email: '',
        mobile: '',
        source: ''
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate submission
        setIsSubmitted(true);
        console.log('Form Submitted:', formData);
    };

    if (isSubmitted) {
        return (
            <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`bg-white ${isPopup ? 'p-8' : 'p-12'} rounded-[2.5rem] shadow-2xl text-center border border-sky-100 max-w-2xl mx-auto`}
            >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Inquiry Submitted!</h2>
                <p className="text-slate-600 mb-8">Thank you for your interest. Our team will contact you soon.</p>
                <button 
                    onClick={() => setIsSubmitted(false)}
                    className="bg-sky-600 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-900 transition-colors shadow-lg shadow-sky-600/20"
                >
                    Submit Another
                </button>
            </motion.div>
        );
    }

    return (
        <div className={`bg-white ${isPopup ? 'p-6 md:p-10' : 'p-8 md:p-12'} rounded-[2.5rem] shadow-2xl border border-sky-50 relative overflow-hidden`}>
            {isPopup || (
                <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                    <Send size={150} className="rotate-12" />
                </div>
            )}

            <div className={`${isPopup ? 'mb-8' : 'mb-10'}`}>
                <h2 className={`${isPopup ? 'text-3xl' : 'text-4xl'} font-black text-slate-900 tracking-tighter mb-1`}>Pre-Registration</h2>
                <p className="text-sky-600 font-bold uppercase tracking-widest text-[10px]">Admission Inquiry 2026–2027</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Branch Selection */}
                    <div className="space-y-2">
                        <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-1">Select Branch *</label>
                        <select 
                            name="branch" 
                            required 
                            value={formData.branch}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-700 outline-none focus:border-sky-500 focus:bg-white transition-all appearance-none cursor-pointer"
                        >
                            <option value="">Select Branch</option>
                            <option value="main">Main Campus (Indore)</option>
                            <option value="north">North Campus</option>
                            <option value="south">South Campus</option>
                        </select>
                    </div>

                    {/* Class Selection */}
                    <div className="space-y-2">
                        <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-1">Select Class *</label>
                        <select 
                            name="studentClass" 
                            required 
                            value={formData.studentClass}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-700 outline-none focus:border-sky-500 focus:bg-white transition-all appearance-none cursor-pointer"
                        >
                            <option value="">Select Class</option>
                            <option value="nursery">Nursery</option>
                            <option value="kg1">KG I</option>
                            <option value="kg2">KG II</option>
                            {Array.from({ length: 8 }, (_, i) => (
                                <option key={i+1} value={i+1}>Class {i+1}</option>
                            ))}
                        </select>
                    </div>

                    {/* Student Name */}
                    <div className="space-y-2">
                        <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-1">Student's Name *</label>
                        <input 
                            type="text" 
                            name="studentName" 
                            required 
                            placeholder="Full Name"
                            value={formData.studentName}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-700 outline-none focus:border-sky-500 focus:bg-white transition-all"
                        />
                    </div>

                    {/* Father Name */}
                    <div className="space-y-2">
                        <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-1">Father's Name *</label>
                        <input 
                            type="text" 
                            name="fatherName" 
                            required 
                            placeholder="Full Name"
                            value={formData.fatherName}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-700 outline-none focus:border-sky-500 focus:bg-white transition-all"
                        />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                        <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-1">Email ID</label>
                        <input 
                            type="email" 
                            name="email" 
                            placeholder="example@mail.com"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-700 outline-none focus:border-sky-500 focus:bg-white transition-all"
                        />
                    </div>

                    {/* Mobile */}
                    <div className="space-y-2">
                        <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-1">Mobile Number *</label>
                        <input 
                            type="tel" 
                            name="mobile" 
                            required 
                            placeholder="+91 XXXXX XXXXX"
                            pattern="[0-9]{10}"
                            value={formData.mobile}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-700 outline-none focus:border-sky-500 focus:bg-white transition-all"
                        />
                    </div>

                    {/* Source Selection */}
                    <div className="space-y-2 md:col-span-2">
                        <label className="text-[11px] font-black uppercase tracking-widest text-slate-400 ml-1">How did you find us? *</label>
                        <select 
                            name="source" 
                            required 
                            value={formData.source}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-slate-700 outline-none focus:border-sky-500 focus:bg-white transition-all appearance-none cursor-pointer"
                        >
                            <option value="">Select Option</option>
                            <option value="social">Social Media (FB/IG)</option>
                            <option value="search">Google Search</option>
                            <option value="referral">Friend / Referral</option>
                            <option value="hoarding">Hoardings / Banners</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                </div>

                <div className="pt-6">
                    <button 
                        type="submit"
                        className="w-full bg-slate-900 text-white hover:bg-sky-600 px-12 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-2xl transition-all duration-300 active:scale-95 flex items-center justify-center gap-3"
                    >
                        Submit Inquiry
                        <Send size={16} />
                    </button>
                    <p className="text-center text-[10px] text-slate-400 mt-4 uppercase tracking-widest font-bold">Secure and private submission</p>
                </div>
            </form>
        </div>
    );
};

export default AdmissionForm;
