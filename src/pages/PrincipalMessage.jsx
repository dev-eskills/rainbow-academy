import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const PrincipalMessage = () => {
  return (
    <div className="min-h-screen bg-white pt-32 pb-20 overflow-hidden relative">
      {/* Background Ornaments */}
      <div className="absolute top-40 right-[-10%] w-96 h-96 bg-slate-50 rounded-full blur-3xl opacity-50 -z-10" />
      <div className="absolute bottom-20 left-[-5%] w-72 h-72 bg-slate-50 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Image Section */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-slate-100 rounded-[2rem] transition-transform" />
              <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden shadow-xl border-4 border-white">
                <img 
                  src="/principal.png" 
                  alt="Principal" 
                  className="w-full h-full object-cover transition-transform duration-700"
                />
              </div>
              {/* Floating Badge */}
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
                className="absolute -bottom-8 -right-8 bg-[#0056a0] text-white p-8 rounded-2xl shadow-xl hidden md:block"
              >
                <div className="text-sm font-bold uppercase tracking-widest opacity-80">Principal</div>
                <div className="text-xl font-bold mt-1">Dr. Rajesh Sharma</div>
                <div className="text-xs mt-1 opacity-70">Ph.D. in Educational Leadership</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Text Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-1/2"
          >
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-slate-50 text-[#0056a0] rounded-full text-xs font-bold uppercase tracking-widest mb-8 border border-slate-100">
              <span className="w-2 h-2 bg-[#0056a0] rounded-full" />
              Leadership Message
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] mb-8 tracking-tighter">
              A Message from the <span className="text-[#0056a0]">Principal</span>
            </h1>

            <div className="relative">
              <Quote className="absolute -top-6 -left-8 text-slate-100 w-24 h-24 -z-10" />
              <div className="space-y-6 text-slate-600 leading-relaxed text-lg">
                <p className="font-bold text-slate-800 text-xl italic border-l-4 border-[#ffbf00] pl-6 mb-8">
                  "Education is not just about academic excellence; it's about nurturing character, curiosity, and the resilience to lead in an ever-changing world."
                </p>
                <p>
                  At Rainbow International Academy, we believe that every child is a unique spectrum of potential. Our mission is to provide an environment where that potential can flourish through a blend of traditional values and modern pedagogical approaches.
                </p>
                <p>
                  Our dedicated faculty works tirelessly to ensure that our students aren't just consumers of information, but creators of knowledge. We focus on 'learning how to learn', equipping our students with the critical thinking skills necessary for the 21st century.
                </p>
                <p>
                  We invite you to be a part of this vibrant learning community, where we celebrate diversity, encourage innovation, and strive for excellence in every endeavor.
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-slate-100">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-1 bg-[#0056a0] rounded-full" />
                  <div className="text-slate-900 font-bold uppercase tracking-widest text-sm">
                    Warm Regards,
                  </div>
                </div>
                <div className="mt-4">
                    <div className="text-2xl font-bold text-slate-900">Dr. Rajesh Sharma</div>
                    <div className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-1">Principal, Rainbow International Academy</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PrincipalMessage;
