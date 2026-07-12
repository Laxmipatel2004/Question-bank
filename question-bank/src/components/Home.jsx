import React from 'react';
import { useNavigate } from "react-router-dom";
import { BookOpen, GraduationCap, Trophy, ArrowRight, Zap, Target, Users } from "lucide-react";
import homeimg from "../assets/homeimg.jpg";

const Home = () => {
  const navigate = useNavigate();

  const stats = [
    { icon: <Users className="w-6 h-6 text-sky-400" />, label: "Students", value: "10,000+" },
    { icon: <BookOpen className="w-6 h-6 text-sky-400" />, label: "Courses", value: "150+" },
    { icon: <GraduationCap className="w-6 h-6 text-sky-400" />, label: "Expert Tutors", value: "50+" },
    { icon: <Trophy className="w-6 h-6 text-sky-400" />, label: "Success Rate", value: "95%" },
  ];

  const features = [
    {
      icon: <Zap className="w-8 h-8 text-yellow-400" />,
      title: "Interactive Quizzes",
      desc: "Gamified learning experience with real-time feedback and detailed score analysis."
    },
    {
      icon: <Target className="w-8 h-8 text-sky-400" />,
      title: "Progress Tracking",
      desc: "Monitor your performance across different languages and save your high scores."
    },
    {
      icon: <GraduationCap className="w-8 h-8 text-purple-400" />,
      title: "Expert Content",
      desc: "Curated tutorials and resources from industry leaders to ensure top-tier learning."
    }
  ];

  return (
    <div className="bg-[#0b1d33] text-white overflow-hidden">

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 px-6">
        {/* Background Particles/Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse delay-700"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
              Master Your Skills
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
              Learn <span className="bg-gradient-to-r from-sky-400 to-blue-600 bg-clip-text text-transparent italic">Faster</span>. <br />
              Code Better. <br />
              Succeed <span className="text-sky-400 underline decoration-sky-500/30 underline-offset-8">Sooner</span>.
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
              Unlock your potential with premium tutorials, interactive assessments,
              and a community of learners dedicated to excellence.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/tutorials")}
                className="group flex items-center gap-2 px-8 py-4 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-2xl transition shadow-xl shadow-sky-900/40 relative overflow-hidden"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
              </button>
              <button
                onClick={() => navigate("/reviews")}
                className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 text-white font-bold rounded-2xl border border-slate-700 transition"
              >
                View Reviews
              </button>
            </div>
          </div>

          <div className="relative group perspective-1000">
            <img
              src={homeimg}
              alt="LearnHub Platform"
              className="rounded-3xl shadow-2xl border border-white/10 transform transition duration-700 group-hover:rotate-x-2 group-hover:rotate-y-[-2deg]"
            />
            <div className="absolute -bottom-6 -left-6 bg-[#112a46]/90 backdrop-blur-xl p-6 rounded-2xl border border-slate-700 shadow-xl hidden md:block animate-bounce-slow">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-sky-500/20 rounded-xl text-sky-400">
                  <Trophy className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Total Achievements</p>
                  <p className="text-2xl font-bold">12,450+</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-white/5 bg-slate-900/30 backdrop-blur-sm relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center group">
              <div className="inline-flex items-center justify-center p-4 bg-sky-500/5 rounded-2xl mb-4 group-hover:bg-sky-500/10 transition">
                {stat.icon}
              </div>
              <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
              <p className="text-gray-400 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Built for Modern <span className="text-sky-400">Developers</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Everything you need to master programming languages and ace your technical interviews.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, idx) => (
            <div key={idx} className="bg-slate-900/40 p-10 rounded-3xl border border-slate-800 hover:border-sky-500/30 transition duration-300 group">
              <div className="mb-6 transform group-hover:scale-110 transition duration-300">{f.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-sky-600 to-blue-800 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-sky-900/20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to Elevate Your Career?</h2>
            <p className="text-sky-100/80 text-lg mb-12 max-w-2xl mx-auto">
              Join LearnHub today and start your journey towards becoming a master developer.
              Free registration, unlimited potential.
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => navigate("/register")}
                className="px-10 py-4 bg-white text-blue-950 font-extrabold rounded-2xl hover:bg-sky-50 transition shadow-xl"
              >
                Sign Up Now
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
