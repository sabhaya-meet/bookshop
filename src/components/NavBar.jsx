import { BookOpenIcon, MagnifyingGlassIcon } from "@heroicons/react/16/solid";
import { useEffect, useState } from "react";
import FloatingParticle from "./FloatingParticle";

const NavBar = ({ handleSearch }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [search, setSearch] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    handleSearch(search);
  };

  // DYNAMIC EFFECT HOVER

  useEffect(() => {
    const handleMouseMove = (e) => {
      const cards = document.querySelectorAll(".dynamic-gradient");
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <nav className="sticky top-0 z-50 bg-gray-900/95 backdrop-blur-2xl border-b border-gray-800 shadow-[0_0_60px_-15_rgba(96,15,0.3)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[4rem] md:min-h-[5rem] items-center justify-between flex-wrap gap-y-3 gap-x-4 py2">
          {/* LOGO SECTION */}

          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
              "--mouse-x": "0px",
              "--mouse-y": "0px",
              background: isHovered
                ? `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y)) rgba(59,130,246,0.4)  transparent 40%`
                : "transparent",
            }}
            className="dynamic-gradient relative overflow-hidden rounded-2xl p-1 hover:scale-105 transition-transform duration-300 order-1 md:order-none"
          >
            <div className="bg-grap-900 backdrop-blur-sm rounded-xl p-2">
              <h1 className="text-lg md:text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent animate-text-shine">
                <BookOpenIcon className="w-5 h-5 md:h-6 md:w-6 inline-block animate-float text-cyan-400 mr-1 md:mr-2 stroke-[2.5]" />
                <a
                  href=""
                  className="ml-1 md:ml-2 text-shadow-[0_0_10px_rgba(96,165,250,0.5)]"
                >
                  BOOKSHOP
                </a>
              </h1>
            </div>
          </div>

          {/* searchbar */}

          <div className="flex-1 flex justify-center">
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-2xl"
              role="search"
              aria-label="Search books"
            >
              <div className="relative">
                {/* glow / outer border */}
                <div
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    boxShadow: "0 6px 30px -18px rgba(59,130,246,0.45)",
                    filter: "blur(10px)",
                    opacity: 0.18,
                  }}
                />
                {/* search box */}
                <div className="relative z-10">
                  <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-300/90 drop-shadow-glow z-10" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Discover your next read..."
                    className="w-full rounded-full bg-[#0c2233]/60 backdrop-blur-sm border border-[#153241] py-3 pl-12 pr-4 text-sm md:text-base placeholder:text-slate-300/60 text-slate-100 outline-none transition-shadow focus:shadow-[0_8px_30px_-10px_rgba(59,130,246,0.35)] focus:border-cyan-300/50 focus-ring-2 focus:ring-cyan-300/30 shadow-xl  duration-300 hover:bg-gray-900/80"
                    aria-label="Search books"
                  />
                </div>
              </div>
            </form>
          </div>

          {/* avatar section */}

          <div className="flex items-center space-x-4  ml-auto md:ml-0">
            <button className="relative p-1 group hover:scale-105 transition-transform ">
              <div className="absolute -inset-1 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full   group-hover:opacity-50 transition-opacity">
                <div className="relative flex items-center justify-center h-8 w-8 md:h-10 md:w-10 rounded-full bg-gray-900/80 border-2 border-cyan-300/20 group-hover:border-cyan-300/40 backdrop-blur-sm  ">
                  <span className="text-lg md:text-xl animate-holo">
                    &#x1F47D;
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 via-transparent to-blue-500/20" />
                </div>

                <div className="absolute -top-1 -right-1 h-2 w-2 md:h-3 md:w-3 bg-cyan-600 rounded-full shadow-glow-plus" />
              </div>
            </button>
          </div>
        </div>
      </div>

      <FloatingParticle />
    </nav>
  );
};

export default NavBar;
