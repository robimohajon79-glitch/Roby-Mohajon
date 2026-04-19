
import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Send, ExternalLink, MessageCircle } from 'lucide-react';
import { PROFILE } from '../constants';

const Contact: React.FC = () => {
  const whatsappNumber = PROFILE.phone.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <section id="contact" className="py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-2">Get In Touch</h2>
            <h3 className="font-heading text-4xl font-bold">Start a Research Conversation</h3>
          </div>

          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <div className="space-y-10">
                <div>
                  <h4 className="text-lg font-bold mb-6 flex items-center">
                    Contact Information
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 group">
                      <div className="p-4 bg-slate-100 dark:bg-slate-900 rounded-2xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all">
                        <Mail size={24} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Email</p>
                        <p className="font-medium">{PROFILE.email}</p>
                      </div>
                    </div>
                    
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                      <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-all border border-emerald-100 dark:border-emerald-900/30">
                        <MessageCircle size={24} />
                      </div>
                      <div>
                        <p className="text-xs text-emerald-500 uppercase font-bold tracking-wider mb-1">WhatsApp (Instant)</p>
                        <p className="font-medium text-slate-900 dark:text-slate-100">{PROFILE.phone}</p>
                      </div>
                    </a>

                    <div className="flex items-center gap-4 group">
                      <div className="p-4 bg-slate-100 dark:bg-slate-900 rounded-2xl text-slate-600 group-hover:bg-slate-800 group-hover:text-white transition-all">
                        <Phone size={24} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Phone</p>
                        <p className="font-medium">{PROFILE.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 group">
                      <div className="p-4 bg-slate-100 dark:bg-slate-900 rounded-2xl text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all">
                        <MapPin size={24} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Location</p>
                        <p className="font-medium">{PROFILE.location}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-bold mb-6 flex items-center">
                    Professional Networks
                  </h4>
                  <div className="flex gap-4">
                    <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-100 dark:bg-slate-900 hover:bg-blue-600 hover:text-white rounded-2xl transition-all">
                      <Linkedin size={24} />
                    </a>
                    <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="p-4 bg-slate-100 dark:bg-slate-900 hover:bg-slate-900 dark:hover:bg-slate-700 hover:text-white rounded-2xl transition-all">
                      <Github size={24} />
                    </a>
                  </div>
                </div>

                <div className="p-8 bg-blue-50 dark:bg-blue-900/10 rounded-3xl border border-blue-100 dark:border-blue-900/30">
                  <p className="text-sm font-medium text-blue-700 dark:text-blue-300 mb-4 italic">
                    "I am currently seeking PhD fellowships in Electrical Engineering or Electrical & Computer Engineering, and am open to research collaborations and consultant roles in Renewable Energy."
                  </p>
                  <a 
                    href={PROFILE.cvLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-sm font-bold text-blue-600 flex items-center hover:underline"
                  >
                    Download Research CV
                    <ExternalLink size={14} className="ml-2" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:w-2/3">
              <form className="bg-slate-50 dark:bg-slate-900 p-10 lg:p-12 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Dr. Jane Smith"
                      className="w-full px-6 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="e.g. smith@university.edu"
                      className="w-full px-6 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2 mb-10">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300 ml-1">Your Message</label>
                  <textarea 
                    rows={6} 
                    placeholder="Describe your research inquiry or professional opportunity..."
                    className="w-full px-6 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                  ></textarea>
                </div>
                <button className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center text-lg">
                  Send Message
                  <Send className="ml-2 w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
