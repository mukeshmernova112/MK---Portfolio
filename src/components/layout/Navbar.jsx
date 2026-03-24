import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import logo from "../../assets/logo.png"; // adjust path

const navItems = ["home", "about", "skills", "projects", "contact"]; // ✅ fixed

const Navbar = () => {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  // 🔥 Scroll Spy
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      navItems.forEach((section) => {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop - 120;
          const height = el.offsetHeight;

          if (window.scrollY >= top && window.scrollY < top + height) {
            setActive(section);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTo = (section) => {
    document.getElementById(section)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/60 backdrop-blur-2xl border-b border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.7)]"
          : "bg-transparent"
      }`}
    >
      <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-5 flex items-center justify-between">

        {/* 🔷 LEFT - PREMIUM LOGO */}
<div
  onClick={() => handleScrollTo("home")}
  className="flex items-center gap-3 cursor-pointer group"
>
  {/* 🔥 LOGO WRAPPER */}
  <div className="relative w-10 h-10">

    {/* Glow effect */}
    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 blur-md opacity-70 group-hover:opacity-100 transition" />

    {/* Logo image */}
    <img
      src={logo}
      alt="MK Logo"
      className="relative w-10 h-10 object-contain rounded-xl bg-black p-1 border border-white/10 group-hover:scale-105 transition"
    />
  </div>

  {/* Brand name */}
  <span className="text-white font-semibold text-lg tracking-wide group-hover:text-purple-400 transition">
    MK
  </span>
</div>

        {/* 🔥 CENTER NAV */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-4 px-6 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl shadow-inner">

            {navItems.map((item) => {
              const isActive = active === item;

              return (
                <button
                  key={item}
                  onClick={() => handleScrollTo(item)}
                  className={`relative px-4 py-2 text-sm capitalize rounded-full transition-all duration-300 ${
                    isActive
                      ? "text-white"
                      : "text-gray-400 hover:text-white"
                  }`}
                >
                  {/* 🔥 ACTIVE BG */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-full -z-10"
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    />
                  )}

                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* 🔘 RIGHT - CTA */}
        <div className="flex items-center">
          <button
            onClick={() => handleScrollTo("contact")}
            className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-[0_0_18px_rgba(139,92,246,0.6)]"
          >
            Contact Me
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;