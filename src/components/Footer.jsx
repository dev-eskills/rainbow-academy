import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube, Twitter, ArrowUp } from 'lucide-react';

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#001529] text-white pt-20 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-16">

        {/* --- TOP FOOTER SECTION --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-sky-700 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-black text-xl">R</span>
              </div>
              <span className="font-black text-xl tracking-tighter">
                RAINBOW <span className="font-light text-sky-400">INTERNATIONAL</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Nurturing global citizens through an innovative, value-based curriculum that sparks curiosity and excellence.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Youtube, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-sky-700 hover:text-white transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h5 className="text-sky-700 font-black uppercase tracking-[0.2em] text-[11px] mb-8">Contact Us</h5>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 group">
                <MapPin size={20} className="text-sky-700 shrink-0" />
                <span className="text-sm text-slate-400 group-hover:text-white transition-colors">
                  Rainbow Avenue, Near Green Park,<br /> Indore, Madhya Pradesh
                </span>
              </li>
              <li className="flex items-center gap-4 group">
                <Phone size={18} className="text-sky-700 shrink-0" />
                <span className="text-sm text-slate-400 group-hover:text-white transition-colors">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-4 group">
                <Mail size={18} className="text-sky-700 shrink-0" />
                <span className="text-sm text-slate-400 group-hover:text-white transition-colors">admissions@rainbowacademy.edu</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-sky-700 font-black uppercase tracking-[0.2em] text-[11px] mb-8">Quick Links</h5>
            <ul className="space-y-3">
              {[
                { name: 'Our Vision & Mission', path: '/about' },
                { name: 'Curriculum Overview', path: '/academics' },
                { name: 'Admission Enquiry', path: '/contact' },
                { name: 'CBSE Disclosure', path: '/mandatory-disclosure' }
              ].map((link) => (
                <li key={link.name}>
                  <NavLink to={link.path} className="text-sm text-slate-400 hover:text-sky-400 transition-colors flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-sky-700 group-hover:w-4 transition-all" />
                    {link.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Policy Tag */}
          <div>
            <h5 className="text-sky-700 font-black uppercase tracking-[0.2em] text-[11px] mb-8">Institutional Policies</h5>
            <div className="flex flex-wrap gap-2">
              {['Privacy', 'Admission', 'Refund', 'Terms'].map((tag) => (
                <NavLink key={tag} to={`/${tag.toLowerCase()}-policy`} className="px-4 py-2 bg-white/5 rounded-lg text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:bg-sky-700 hover:text-white transition-all">
                  {tag} Policy
                </NavLink>
              ))}
            </div>
            <button
              onClick={scrollToTop}
              className="mt-8 flex items-center gap-3 text-sky-700 font-black text-[10px] uppercase tracking-widest group"
            >
              Back to Top <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* --- BOTTOM BAR --- */}
        <div className="border-t border-white/5 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
            <p>© {new Date().getFullYear()} Rainbow International Academy. All Rights Reserved.</p>
            <p>Designed for Academic Excellence</p>
          </div>
        </div>
      </div>

      {/* Subtle Gradient Accent */}
      <div className="h-1.5 w-full bg-gradient-to-r from-sky-600 via-blue-400 to-sky-600" />
    </footer>
  );
}

export default Footer;