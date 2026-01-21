// import { Link } from "react-router-dom";
import {Link} from "react-router-dom"

export const Footer = () => {
  return (
    <footer className="w-full bg-[#0D0D0F] mt-16 pt-12 pb-4" style={{ color: '#ffffff' }}>
      <div className="max-w-[1000px] mx-auto px-6">

        {/* TOP SECTION */}
        <div className="flex flex-col md:flex-row justify-between  gap-20">

          {/* BRAND */}
          <div className="relative pt-16">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-9 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-lg font-bold">🎓</span>
              </div>
              <span className="text-white text-lg font-bold">CA MONK</span>
            </div>

            <p className="text-white/50 text-sm leading-relaxed max-w-[300px]">
              Empowering the next generation of financial leaders with tools,
              community, and knowledge.
            </p>
          </div>

          {/* RIGHT SIDE - RESOURCES, PLATFORM, CONNECT in a row */}
          <div className="flex gap-32 justify-end items-start flex-1">
            {/* RESOURCES */}
            <div>
              <h3 className="font-semibold text-white mb-3 tracking-wide text-sm">
                RESOURCES
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/" className="text-white/60 hover:text-white">Blog</Link></li>
                <li><Link to="/" className="text-white/60 hover:text-white">Webinars</Link></li>
                <li><Link to="/" className="text-white/60 hover:text-white">Case Studies</Link></li>
              </ul>
            </div>

            {/* PLATFORM */}
            <div>
              <h3 className="font-semibold text-white mb-3 tracking-wide text-sm">
                PLATFORM
              </h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/" className="text-white/60 hover:text-white">Job Board</Link></li>
                <li><Link to="/" className="text-white/60 hover:text-white">Practice Tests</Link></li>
                <li><Link to="/" className="text-white/60 hover:text-white">Mentorship</Link></li>
              </ul>
            </div>

            {/* CONNECT */}
            <div>
              <h3 className="font-semibold text-white mb-3 tracking-wide text-sm">
                CONNECT
              </h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-white/60 hover:text-white">LinkedIn</a></li>
                <li><a href="#" className="text-white/60 hover:text-white">Twitter</a></li>
                <li><a href="#" className="text-white/60 hover:text-white">Instagram</a></li>
              </ul>
            </div>
          </div>

        </div>

        {/* BOTTOM SECTION */}
        <div className="border-t border-white/10 mt-10 pt-4 flex flex-col md:flex-row justify-between items-center">

          <p className="text-white/40 text-xs md:text-sm">
            © 2024 CA Monk. All rights reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0 text-xs md:text-sm">
            <Link to="/" className="text-white/50 hover:text-white">Privacy Policy</Link>
            <Link to="/" className="text-white/50 hover:text-white">Terms of Service</Link>
          </div>

        </div>

      </div>
    </footer>
  );
};

