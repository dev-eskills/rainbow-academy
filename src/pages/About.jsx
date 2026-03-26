import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, ShieldCheck, Landmark, Heart, Users, GraduationCap, Globe, Sparkles, Quote } from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};

function About() {
  return (
    <div className="bg-white">

      {/* --- 1. MODERN HEADER (Sky Blue Theme) --- */}
      <section className="bg-[#001529] py-17 text-white relative overflow-hidden">
        {/* Animated Background Overlay */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px]" />
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <Sparkles size={20} className="text-sky-400" />
            <h4 className="text-sky-400 font-black uppercase tracking-[0.5em] text-[10px]">
              Established 2003
            </h4>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl font-black tracking-tighter leading-none"
          >
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500 italic">Story.</span>
          </motion.h1>
          <div className="w-24 h-1.5 bg-sky-700 mx-auto mt-10 rounded-full shadow-[0_0_20px_rgba(14,165,233,0.5)]" />
        </div>
      </section>

      {/* --- 2. THE VISIONARY SPLIT --- */}
      <section className="py-24 container mx-auto px-6 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-8 leading-tight tracking-tight">
              A Legacy of <br />
              <span className="text-sky-700">Holistic Excellence</span>
            </h2>
            <p className="text-slate-500 text-lg leading-relaxed mb-10 border-l-4 border-sky-100 pl-8">
              Rainbow International Academy is more than an institution; it is a community where curiosity meets opportunity. Founded on the principles of integrity and innovation, we provide a safe, green, and technologically advanced environment for the leaders of 2026 and beyond.
            </p>
            <div className="flex gap-12 pt-4 mt-8">
              <div>
                <p className="text-4xl font-black text-slate-900">22+</p>
                <p className="text-[10px] uppercase tracking-widest font-black text-sky-600 mt-1">Years of Trust</p>
              </div>
              <div>
                <p className="text-4xl font-black text-slate-900">5000+</p>
                <p className="text-[10px] uppercase tracking-widest font-black text-sky-600 mt-1">Global Alumni</p>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-8">
            <motion.div
              whileHover={{ x: 15 }}
              className="p-10 rounded-[2.5rem] bg-sky-50 border border-sky-100 shadow-xl shadow-sky-100/20 flex gap-8 items-center group transition-all"
            >
              <div className="bg-white p-5 rounded-2xl shadow-lg text-sky-700 group-hover:bg-sky-700 group-hover:text-white transition-all"><Target size={32} /></div>
              <div>
                <h3 className="font-black text-slate-900 text-xl uppercase tracking-tight">Our Vision</h3>
                <p className="text-sm text-slate-500 italic mt-2">Empowering global citizens to lead with compassion and futuristic ethics.</p>
              </div>
            </motion.div>

            <motion.div
              whileHover={{ x: 15 }}
              className="p-10 rounded-[2.5rem] bg-slate-900 text-white shadow-2xl flex gap-8 items-center group transition-all"
            >
              <div className="bg-white/10 p-5 rounded-2xl shadow-lg text-sky-400 group-hover:bg-sky-400 group-hover:text-white transition-all"><Eye size={32} /></div>
              <div>
                <h3 className="font-black text-sky-400 text-xl uppercase tracking-tight">Our Mission</h3>
                <p className="text-sm text-slate-300 mt-2">Fueling intellectual growth through immersive, activity-based digital learning.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- 3. LEADERSHIP MESSAGE (Editorial Modern) --- */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 lg:px-16">
          <div className="bg-white rounded-[4rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row min-h-[600px] border border-slate-100">
            <div className="lg:w-2/5 relative">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                alt="Leadership"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-12 left-12 text-white">
                <p className="font-black text-3xl tracking-tighter">Office of the Principal</p>
                <p className="text-[10px] uppercase tracking-[0.4em] text-sky-400 font-bold mt-2">Rainbow International Academy</p>
              </div>
            </div>

            <div className="lg:w-3/5 p-12 lg:p-24 flex flex-col justify-center bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-opacity-5">
              <Quote className="text-sky-100 w-20 h-20 mb-8" />
              <p className="text-slate-600 leading-relaxed text-2xl font-light italic mb-10">
                "Education is the art of drawing out the best in each learner. At Rainbow, our classrooms are purposeful, joyful sanctuaries where students feel empowered to experiment and grow."
              </p>
              <div className="pt-10 border-t border-slate-100 flex items-center gap-6">
                <div className="w-16 h-1 bg-sky-700 rounded-full" />
                <div>
                  <p className="font-black text-slate-900 text-xl tracking-widest uppercase">The Leadership Team</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Dedicated to Academic Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 4. THE CORE PILLARS (Modern Bento Grid) --- */}
      <section className="py-32 container mx-auto px-6 lg:px-16">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h4 className="text-sky-700 font-black uppercase tracking-[0.4em] text-[10px] mb-4">Our Foundations</h4>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-none">Infrastructure Pillars</h2>
          </div>
          <p className="text-slate-400 font-medium max-w-xs text-sm italic">Equipping our learners with global tools for a digital future.</p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            { icon: <Landmark />, title: "Campus", desc: "A sprawling 21-acre smart campus with integrated green zones." },
            { icon: <ShieldCheck />, title: "Safety", desc: "AI-enhanced GPS tracking and 24/7 campus surveillance." },
            { icon: <Globe />, title: "Technology", desc: "Next-gen STEM, robotics, and immersive virtual labs." },
            { icon: <Heart />, title: "Wellbeing", desc: "Holistic mindfulness lounge and child counseling wing." }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ delay: i * 0.1 }}
              className="p-10 bg-white border border-slate-100 rounded-[3rem] shadow-xl shadow-slate-200/50 hover:bg-sky-700 group transition-all duration-500 cursor-default"
            >
              <div className="w-16 h-16 bg-sky-50 text-sky-700 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-white transition-all duration-500 shadow-sm">
                {React.cloneElement(item.icon, { size: 28 })}
              </div>
              <h4 className="text-xl font-black mb-4 text-slate-900 group-hover:text-white uppercase tracking-tight transition-colors">{item.title}</h4>
              <p className="text-sm leading-relaxed text-slate-500 group-hover:text-sky-50 transition-colors">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;