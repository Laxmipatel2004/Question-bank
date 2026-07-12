import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Youtube, Twitter, Github, Linkedin, MessageSquare } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#08152b] text-white border-t border-white/5 font-inter">
      <div className="max-w-7xl mx-auto px-6 py-20 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-sky-500/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">

          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="text-3xl font-extrabold bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent tracking-tight">
              LearnHub
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Empowering the next generation of developers through premium content,
              interactive learning, and expert mentorship.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2.5 bg-slate-800/50 rounded-xl hover:bg-sky-600 hover:text-white transition text-gray-400"><Twitter size={18} /></a>
              <a href="#" className="p-2.5 bg-slate-800/50 rounded-xl hover:bg-sky-600 hover:text-white transition text-gray-400"><Github size={18} /></a>
              <a href="#" className="p-2.5 bg-slate-800/50 rounded-xl hover:bg-sky-600 hover:text-white transition text-gray-400"><Linkedin size={18} /></a>
              <a href="#" className="p-2.5 bg-slate-800/50 rounded-xl hover:bg-red-600 hover:text-white transition text-gray-400"><Youtube size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white border-b border-sky-500/30 pb-2 inline-block">Explore</h3>
            <ul className="space-y-4">
              <li><Link to="/" className="text-gray-400 hover:text-sky-400 transition text-sm font-medium">Home</Link></li>
              <li><Link to="/tutorials" className="text-gray-400 hover:text-sky-400 transition text-sm font-medium">Tutorials</Link></li>
              <li><Link to="/reviews" className="text-gray-400 hover:text-sky-400 transition text-sm font-medium">Reviews</Link></li>
              <li><Link to="/teachers" className="text-gray-400 hover:text-sky-400 transition text-sm font-medium">Our Faculty</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white border-b border-sky-500/30 pb-2 inline-block">Resources</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-sky-400 transition text-sm font-medium">Documentation</a></li>
              <li><a href="#" className="text-gray-400 hover:text-sky-400 transition text-sm font-medium">Community Forum</a></li>
              <li><a href="#" className="text-gray-400 hover:text-sky-400 transition text-sm font-medium">Job Board</a></li>
              <li><a href="#" className="text-gray-400 hover:text-sky-400 transition text-sm font-medium">Blog</a></li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-white border-b border-sky-500/30 pb-2 inline-block">Support</h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-3 group text-gray-400">
                <Mail size={18} className="text-sky-400" />
                <span className="text-sm font-medium group-hover:text-white transition cursor-pointer">support@learnhub.com</span>
              </li>
              <li className="flex items-start gap-3 group text-gray-400">
                <Phone size={18} className="text-sky-400" />
                <span className="text-sm font-medium group-hover:text-white transition cursor-pointer">+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-3 group text-gray-400">
                <MapPin size={18} className="text-sky-400" />
                <span className="text-sm font-medium group-hover:text-white transition cursor-pointer">New Delhi, India</span>
              </li>
            </ul>
            <button className="mt-8 w-full flex items-center justify-center gap-2 bg-sky-600/10 hover:bg-sky-600 text-sky-400 hover:text-white py-3 rounded-2xl border border-sky-500/20 transition font-bold text-sm">
              <MessageSquare size={16} /> Live Chat
            </button>
          </div>

        </div>
      </div>

      <div className="bg-[#050d1a] border-t border-white/5 py-8 px-6 text-center">
        <p className="text-gray-500 text-sm font-medium">
          © {new Date().getFullYear()} LearnHub | Designed for Excellence by <span className="text-sky-400">LearnHub Team</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
