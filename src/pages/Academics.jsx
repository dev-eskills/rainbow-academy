import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { BookOpen, FlaskConical, Cpu, Music, Languages, Trophy, ArrowRight } from 'lucide-react';
import { stages } from '../mock-data/academics';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

function Academics() {
  return (
    <main className="bg-white overflow-x-hidden">

      {/* --- 1. ACADEMIC HERO --- */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2000"
            className="w-full h-full object-cover grayscale opacity-30"
            alt="Library"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-sky-700/90 to-white" />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.h4 initial="hidden" animate="visible" variants={fadeInUp} className="text-[#c5a059] font-black uppercase tracking-[0.4em] text-sm mb-4">
            Curriculum for 2026-27
          </motion.h4>
          <motion.h1 initial="hidden" animate="visible" variants={fadeInUp} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-bold text-white mb-6">
            Academics at <span className="italic">Rainbow</span>
          </motion.h1>
          <motion.p initial="hidden" animate="visible" variants={fadeInUp} transition={{ delay: 0.2 }} className="text-white/80 max-w-2xl mx-auto text-lg">
            Our CBSE-aligned pedagogy blends traditional academic rigor with 21st-century skill-sets.
          </motion.p>
        </div>
      </section>

      {/* --- 2. THE THREE STAGES --- */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-8">
          {stages.map((stage, i) => (
            <motion.div
              key={i}
              initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeInUp} transition={{ delay: i * 0.1 }}
              className="group flex flex-col rounded-3xl overflow-hidden border border-slate-100 shadow-xl shadow-slate-200/50"
            >
              <div className="h-60 overflow-hidden">
                <img src={stage.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={stage.title} />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <span className={`w-fit px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 ${stage.color}`}>
                  {stage.age}
                </span>
                <h3 className="text-2xl font-bold text-sky-700 mb-4">{stage.title}</h3>
                <p className="text-slate-600 mb-6 flex-1 italic">"{stage.desc}"</p>
                <ul className="space-y-3">
                  {stage.points.map((p, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#c5a059]" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- 3. CORE PILLARS SECTION --- */}
      <section className="bg-sky-700 py-24 text-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 italic">The Learning Approach</h2>
              <p className="opacity-80 text-lg leading-relaxed font-light">
                We believe in Concept Clarity over Rote Learning. Our students don't just solve problems;
                they understand the 'Why' behind every answer.
              </p>
            </div>
            <NavLink to="/contact" className="bg-[#c5a059] text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-sky-700 transition-all flex items-center gap-2">
              Explore Our Labs <ArrowRight size={20} />
            </NavLink>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <FlaskConical size={32} />, title: "Experiment Lab", desc: "Advanced labs for physics, chemistry, and biology." },
              { icon: <Cpu size={32} />, title: "STEM & Coding", desc: "Integrating AI and robotics from early middle school." },
              { icon: <Languages size={32} />, title: "Literary Hub", desc: "Multi-lingual focus and advanced reading program." },
              { icon: <Trophy size={32} />, title: "Competitions", desc: "Mentorship for Olympiads, JEE, and NEET." },
            ].map((pillar, i) => (
              <motion.div
                key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 hover:bg-white hover:text-sky-700 transition-all group"
              >
                <div className="text-[#c5a059] group-hover:text-sky-700 mb-6 transition-colors">{pillar.icon}</div>
                <h4 className="text-xl font-bold mb-3 uppercase tracking-tighter">{pillar.title}</h4>
                <p className="text-sm opacity-70 group-hover:opacity-100">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- 4. CO-CURRICULAR HIGHLIGHT --- */}
      <section className="py-24 container mx-auto px-6">
        <div className="bg-slate-50 rounded-[3rem] p-12 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 space-y-6">
            <h2 className="text-4xl font-bold text-sky-700">Co-Curricular <br />Integration</h2>
            <p className="text-slate-600 text-lg italic leading-relaxed">
              "A brilliant mind needs a healthy spirit."
            </p>
            <div className="grid grid-cols-2 gap-4">
              {["Visual Arts", "Performing Arts", "Sports League", "Public Speaking"].map((item) => (
                <div key={item} className="flex items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                  <div className="w-2 h-2 rounded-full bg-sky-700" />
                  <span className="font-bold text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-500">
              We offer specialized clubs for drama, coding, chess, and music to ensure every child discovers their hidden talent.
            </p>
          </div>
          <div className="lg:w-1/2 relative">
            <img
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1000"
              className="rounded-[2rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
              alt="Activities"
            />
            <div className="absolute -bottom-6 -right-6 bg-[#c5a059] p-8 rounded-2xl text-white shadow-xl flex items-center gap-4">
              <Music size={32} />
              <div className="leading-none">
                <p className="text-2xl font-black">20+</p>
                <p className="text-[10px] uppercase tracking-widest opacity-80 font-bold">Creative Clubs</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Academics;