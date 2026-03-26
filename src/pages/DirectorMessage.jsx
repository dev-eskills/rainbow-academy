import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const DirectorMessage = () => {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20 overflow-hidden relative">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-slate-50 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-slate-50 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col-reverse lg:flex-row gap-16 items-center">
          {/* Text Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-slate-50 text-[#0056a0] rounded-full text-xs font-bold uppercase tracking-widest mb-8 border border-slate-100">
              <span className="w-2 h-2 bg-[#0056a0] rounded-full" />
              Visionary Leadership
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-8 tracking-tighter text-slate-900">
              Our Vision for the <span className="text-[#0056a0]">Future</span>
            </h1>

            <div className="relative">
              <Quote className="absolute -top-6 -left-8 text-slate-100 w-24 h-24 -z-10" />
              <div className="space-y-6 text-slate-500 leading-relaxed text-lg">
                <p className="font-bold text-slate-800 text-xl italic border-l-4 border-[#ffbf00] pl-6 mb-8">
                  "Our goal is to build a global institution that transcends geographical boundaries and traditional mindsets, fostering innovators who will shape the next generation."
                </p>
                <p>
                  At Rainbow International Academy, we are building more than just a school; we are creating a crucible for transformation. Our philosophy is rooted in the belief that education should be holistic—empowering the mind, strengthening the body, and enriching the soul.
                </p>
                <p>
                  We are committed to providing infrastructure that rivals the best in the world, and a curriculum that is both globally relevant and locally rooted. Our focus on technology and innovation is balanced with a deep respect for our cultural heritage.
                </p>
                <p>
                  As we embark on this new session, we remain dedicated to our core values while embracing the changes of a dynamic world. We are building the leaders of tomorrow, today.
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-slate-100">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-1 bg-[#0056a0] rounded-full" />
                  <div className="text-slate-400 font-bold uppercase tracking-widest text-sm">
                    With Vision,
                  </div>
                </div>
                <div className="mt-4">
                    <div className="text-2xl font-bold text-slate-900">Mr. Vikram Aditya</div>
                    <div className="text-sm font-bold text-[#0056a0] uppercase tracking-widest mt-1">Managing Director, Rainbow Group</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-slate-100 rounded-[2rem] transition-transform" />
              
              <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-xl border-4 border-white">
                <img 
                  src="/director.png" 
                  alt="Director" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-[#0056a0] text-white p-6 rounded-2xl shadow-xl hidden md:block">
                <div className="text-xs font-bold uppercase tracking-widest opacity-80">Managing Director</div>
                <div className="text-xl font-bold mt-1">Mr. Vikram Aditya</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DirectorMessage;
