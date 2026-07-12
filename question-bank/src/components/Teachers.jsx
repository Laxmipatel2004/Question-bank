import { Youtube, GraduationCap, Award, ExternalLink } from "lucide-react";
import AmanImg from "../assets/Teachers/teacher1.jpg";
import HarrayImg from "../assets/Teachers/teacher2.webp";
import LoveBabbar from "../assets/Teachers/teacher3.png";
import ShardhImg from "../assets/Teachers/teacher4.webp";

const teachers = [
  {
    name: "Aman Dhattarwal",
    subject: "Java & DSA Expert",
    experience: "8+ Years Experience",
    image: AmanImg,
    youtube: "https://www.youtube.com/@ApnaCollegeOfficial",
    tagline: "Simplifying complex DSA concepts for thousands of students."
  },
  {
    name: "Harry",
    subject: "Full-Stack Web Architect",
    experience: "10+ Years Experience",
    image: HarrayImg,
    youtube: "https://www.youtube.com/@CodeWithHarry",
    tagline: "From zero to full-stack ninja with hands-on projects."
  },
  {
    name: "Love Babbar",
    subject: "Competitive Programming",
    experience: "9+ Years Experience",
    image: LoveBabbar,
    youtube: "https://www.youtube.com/@LoveBabbar",
    tagline: "Cracking placement interviews at top product companies."
  },
  {
    name: "Shradha Khapra",
    subject: "Frontend Engineering",
    experience: "7+ Years Experience",
    image: ShardhImg,
    youtube: "https://www.youtube.com/@ApnaCollegeOfficial",
    tagline: "Designing world-class user interfaces and React masters."
  },
];

export default function Teachers() {
  return (
    <div className="min-h-screen bg-[#0b1d33] pt-28 pb-20 px-6 text-white font-inter">
      <div className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent mb-6">
          Learn From the Best
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Our faculty consists of industry veterans and renowned educators who are passionate about teaching and mentoring.
        </p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {teachers.map((teacher, index) => (
          <div
            key={index}
            className="group bg-[#112a46]/80 backdrop-blur-md rounded-[2.5rem] p-8 flex flex-col md:flex-row gap-8 items-center border border-slate-700/50 hover:border-sky-500/40 transition-all duration-500 shadow-xl hover:shadow-sky-900/20"
          >
            {/* Teacher Image Wrapper */}
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-sky-500/20 rounded-full blur-2xl group-hover:bg-sky-500/30 transition"></div>
              <img
                src={teacher.image}
                alt={teacher.name}
                className="relative z-10 w-40 h-40 rounded-full object-cover border-4 border-[#0b1d33] shadow-2xl transition duration-500 transform group-hover:scale-105"
              />
              <div className="absolute -bottom-2 -right-2 bg-red-600 p-2.5 rounded-2xl shadow-lg border-2 border-slate-900 group-hover:rotate-12 transition">
                <Youtube size={20} className="text-white" />
              </div>
            </div>

            {/* Teacher Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                <h2 className="text-2xl font-bold text-white group-hover:text-sky-400 transition">{teacher.name}</h2>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20 whitespace-nowrap self-center md:self-auto">
                  <Award size={14} /> {teacher.experience}
                </span>
              </div>

              <p className="text-sky-400 font-semibold mb-4 flex items-center justify-center md:justify-start gap-2">
                <GraduationCap size={18} /> {teacher.subject}
              </p>

              <p className="text-slate-400 text-sm italic leading-relaxed mb-8">
                "{teacher.tagline}"
              </p>

              <a
                href={teacher.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-red-600 text-white px-6 py-3 rounded-2xl font-bold transition shadow-lg shadow-black/20 group/btn"
              >
                Visit Channel <ExternalLink size={16} className="opacity-50 group-hover/btn:opacity-100 transition" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
