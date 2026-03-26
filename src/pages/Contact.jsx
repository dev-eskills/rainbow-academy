import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from 'lucide-react'

function Contact() {
  const [status, setStatus] = useState('idle')
  const [form, setForm] = useState({
    parentName: '',
    phone: '',
    email: '',
    classInterested: 'Pre-Nursery',
    message: '',
  })

  const canSubmit = useMemo(() => {
    if (status === 'submitting') return false
    return form.parentName.trim().length > 1 && form.phone.trim().length >= 8
  }, [form.parentName, form.phone, status])

  const updateField = (key) => (e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    if (!canSubmit) return
    setStatus('submitting')
    setTimeout(() => setStatus('submitted'), 800)
  }

  return (
    // Adjusted pt-24 for mobile to prevent content hiding behind fixed header
    <main className="bg-slate-50 pt-24 md:pt-21 min-h-screen pb-10 md:pb-20">
      <section className="container mx-auto px-4 sm:px-6">

        {/* --- HEADER --- */}
        <div className="mb-10 md:mb-16 text-center max-w-3xl mx-auto">
          <motion.h4
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="text-[#c5a059] font-black uppercase tracking-[0.3em] md:tracking-[0.4em] text-[10px] md:text-xs mb-2 md:mb-3"
          >
            Get In Touch
          </motion.h4>
          <h2 className="text-3xl md:text-5xl font-bold text-sky-700">Admission Enquiry</h2>
          <p className="mt-3 md:mt-4 text-slate-500 text-sm md:text-lg px-2">
            Our admissions team is here to guide you through every step of the process.
          </p>
        </div>

        {/* Changed to grid-cols-1 for mobile, lg:grid-cols-12 for desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* --- LEFT: SCHOOL INFO CARDS --- */}
          <div className="lg:col-span-5 space-y-4 md:space-y-6 order-2 lg:order-1">
            <div className="bg-sky-700 text-white p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 md:p-8 opacity-10">
                <MessageSquare className="w-20 h-20 md:w-32 md:h-32" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 italic">School Office</h3>

              <div className="space-y-5 md:space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-2.5 md:p-3 rounded-xl text-[#c5a059] shrink-0"><Phone size={18} /></div>
                  <div>
                    <p className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold opacity-60 mb-0.5">Call / WhatsApp</p>
                    <p className="text-base md:text-lg font-semibold">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-2.5 md:p-3 rounded-xl text-[#c5a059] shrink-0"><Mail size={18} /></div>
                  <div>
                    <p className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold opacity-60 mb-0.5">Email Enquiry</p>
                    <p className="text-base md:text-lg font-semibold break-all">admissions@rainbowacademy.edu</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-2.5 md:p-3 rounded-xl text-[#c5a059] shrink-0"><MapPin size={18} /></div>
                  <div>
                    <p className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold opacity-60 mb-0.5">Visit Campus</p>
                    <p className="text-base md:text-lg font-semibold">Rainbow Avenue, Near Green Park,<br />Indore, Madhya Pradesh</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-5 md:p-8 rounded-2xl md:rounded-3xl border border-slate-200 flex items-center gap-4 md:gap-6 shadow-sm">
              <div className="bg-emerald-50 p-3 md:p-4 rounded-xl md:rounded-2xl text-sky-700 shrink-0"><Clock size={20} /></div>
              <div>
                <h4 className="font-bold text-sky-700 text-sm md:text-base">Office Hours</h4>
                <p className="text-xs md:text-sm text-slate-500">Mon–Sat: 9:00 AM – 3:00 PM</p>
              </div>
            </div>
          </div>

          {/* --- RIGHT: THE FORM --- */}
          <div className="lg:col-span-7 bg-white p-6 md:p-14 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100 order-1 lg:order-2">
            {status === 'submitted' ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6 md:py-10">
                <div className="w-16 h-16 md:w-20 md:h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <Send size={30} className="md:size-10" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-sky-700 mb-3 md:mb-4">Enquiry Received!</h3>
                <p className="text-sm md:text-base text-slate-600 mb-6 md:mb-8 max-w-sm mx-auto">
                  Thank you for your interest. Our admissions counselor will contact you shortly to schedule a visit.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="text-[#c5a059] text-sm md:text-base font-bold border-b-2 border-[#c5a059] pb-1 hover:text-sky-700 hover:border-sky-700 transition-all"
                >
                  Submit Another Enquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5 md:space-y-8">
                {/* Inputs stack on small mobile via gap-5, grid-cols-2 on desktop */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[10px] md:text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Parent Name</label>
                    <input
                      value={form.parentName}
                      onChange={updateField('parentName')}
                      placeholder="e.g. Rahul Sharma"
                      required
                      className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 md:p-4 text-sm outline-none transition-all focus:border-[#c5a059] focus:bg-white"
                    />
                  </div>
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[10px] md:text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Phone Number</label>
                    <input
                      value={form.phone}
                      onChange={updateField('phone')}
                      placeholder="+91 00000 00000"
                      required
                      type="tel"
                      className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 md:p-4 text-sm outline-none transition-all focus:border-[#c5a059] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[10px] md:text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Email ID</label>
                    <input
                      value={form.email}
                      onChange={updateField('email')}
                      placeholder="name@example.com"
                      type="email"
                      className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 md:p-4 text-sm outline-none transition-all focus:border-[#c5a059] focus:bg-white"
                    />
                  </div>
                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-[10px] md:text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Grade of Interest</label>
                    <select
                      value={form.classInterested}
                      onChange={updateField('classInterested')}
                      className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 md:p-4 text-sm outline-none transition-all focus:border-[#c5a059] focus:bg-white cursor-pointer"
                    >
                      {['Pre-Nursery', 'Nursery', 'LKG', 'UKG', 'Class I', 'Class II', 'Class IX', 'Class XI'].map(grade => (
                        <option key={grade}>{grade}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5 md:space-y-2">
                  <label className="text-[10px] md:text-xs font-black uppercase tracking-widest text-slate-400 ml-1">Your Message</label>
                  <textarea
                    value={form.message}
                    onChange={updateField('message')}
                    placeholder="Tell us about your child..."
                    rows={3}
                    className="w-full bg-slate-50 border-b-2 border-slate-100 p-3 md:p-4 text-sm outline-none transition-all focus:border-[#c5a059] focus:bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!canSubmit}
                  className="w-full bg-sky-700 text-white py-4 md:py-5 rounded-xl md:rounded-2xl font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-xs md:text-sm shadow-xl hover:bg-[#c5a059] transition-all disabled:bg-slate-300 disabled:shadow-none"
                >
                  {status === 'submitting' ? 'Processing...' : 'Send Enquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Contact