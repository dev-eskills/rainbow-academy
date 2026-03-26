import { GraduationCap, ShieldCheck, Trophy, Users } from 'lucide-react'
import React from 'react'

function Stats() {
  return (
    <>
      <section className="relative z-20 -mt-16 container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0 bg-white shadow-xl rounded-2xl overflow-hidden border-b-4 border-[#ffbf00]">
          {[
            { icon: <GraduationCap />, label: "CBSE", sub: "Curriculum" },
            { icon: <Users />, label: "15:1", sub: "Student Ratio" },
            { icon: <Trophy />, label: "Modern", sub: "Laboratory & Library" },
            { icon: <ShieldCheck />, label: "Secure", sub: "GPS Tracked Campus" }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center p-8 border-r border-slate-100 last:border-0 hover:bg-slate-50 transition-colors">
              <div className="text-[#0056a0] mb-3">{stat.icon}</div>
              <h3 className="text-3xl font-bold text-[#003366]">{stat.label}</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>
</>
  )
}

export default Stats