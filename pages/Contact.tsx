
import React from 'react';
import { Mail, MapPin, Linkedin, Twitter, Youtube, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-1000 bg-brand-black pt-64 pb-32">
      <div className="max-w-[1400px] mx-auto px-8 flex flex-col lg:flex-row gap-32">
        <div className="flex-1">
          <h1 className="text-7xl md:text-9xl font-serif font-black text-brand-white mb-12 italic leading-none">Contact.</h1>
          <p className="text-2xl text-brand-grey/60 mb-20 font-light leading-relaxed max-w-lg">
            For global speaking inquiries, strategic board appointments, or press requests. Please allow 48 hours for a response.
          </p>
          
          <div className="space-y-16">
            <div className="flex items-center gap-10 group">
              <div className="w-20 h-20 rounded-full bg-brand-prussian flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-brand-black transition-all duration-500">
                <Mail size={32} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-black text-brand-grey/40 tracking-[0.4em] mb-2">Inquiries</p>
                <a href="mailto:contact@danilomcgarry.com" className="text-2xl font-serif font-bold text-brand-white group-hover:text-brand-orange transition-colors">contact@danilomcgarry.com</a>
              </div>
            </div>
            
            <div className="flex items-center gap-10 group">
              <div className="w-20 h-20 rounded-full bg-brand-prussian flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-brand-black transition-all duration-500">
                <MapPin size={32} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-black text-brand-grey/40 tracking-[0.4em] mb-2">Regional Presence</p>
                <p className="text-2xl font-serif font-bold text-brand-white">London • Dubai • New York</p>
              </div>
            </div>
          </div>

          <div className="mt-24 pt-24 border-t border-brand-white/5 flex gap-8">
             {[Linkedin, Twitter, Youtube].map((Icon, i) => (
               <a key={i} href="#" className="w-16 h-16 bg-brand-prussian/50 flex items-center justify-center text-brand-white hover:text-brand-orange transition-colors rounded-lg border border-brand-white/5">
                 <Icon size={24} />
               </a>
             ))}
          </div>
        </div>

        <div className="flex-[1.2] bg-brand-prussian/20 p-12 md:p-24 border border-brand-white/5 relative shadow-3xl">
          <div className="absolute top-0 left-0 w-full h-1 bg-brand-orange"></div>
          <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
               <div className="space-y-4">
                 <label className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-orange italic">Identity</label>
                 <input type="text" placeholder="Full Name" className="w-full bg-transparent border-b-2 border-brand-white/10 py-6 text-2xl text-brand-white focus:outline-none focus:border-brand-orange transition-all placeholder:text-brand-white/5 font-serif italic" />
               </div>
               <div className="space-y-4">
                 <label className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-orange italic">Digital Address</label>
                 <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b-2 border-brand-white/10 py-6 text-2xl text-brand-white focus:outline-none focus:border-brand-orange transition-all placeholder:text-brand-white/5 font-serif italic" />
               </div>
            </div>
            <div className="space-y-4">
               <label className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-orange italic">Organization</label>
               <input type="text" placeholder="Company" className="w-full bg-transparent border-b-2 border-brand-white/10 py-6 text-2xl text-brand-white focus:outline-none focus:border-brand-orange transition-all placeholder:text-brand-white/5 font-serif italic" />
            </div>
            <div className="space-y-4">
               <label className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-orange italic">Strategic Interest</label>
               <select className="w-full bg-transparent border-b-2 border-brand-white/10 py-6 text-2xl text-brand-white focus:outline-none focus:border-brand-orange transition-all appearance-none cursor-pointer font-serif italic">
                 <option className="bg-brand-black">Keynote Engagement</option>
                 <option className="bg-brand-black">Board Advisory</option>
                 <option className="bg-brand-black">Press Inquiry</option>
               </select>
            </div>
            <div className="space-y-4">
               <label className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-orange italic">Project Details</label>
               <textarea rows={4} placeholder="Your message..." className="w-full bg-transparent border-b-2 border-brand-white/10 py-6 text-2xl text-brand-white focus:outline-none focus:border-brand-orange transition-all placeholder:text-brand-white/5 font-serif italic"></textarea>
            </div>
            <button className="w-full py-8 bg-brand-orange text-brand-black font-black uppercase tracking-[0.4em] text-sm flex items-center justify-center gap-6 group hover:bg-brand-white transition-all">
              Initialize Connection <Send size={20} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
