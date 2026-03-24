import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaArrowRight } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import Particles from "@tsparticles/react";
import { loadFull } from "tsparticles";
import { useEffect, useState } from "react";

// ✅ React Animated Counter (No errors)
const Counter = ({ end, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000; // 2s
    const increment = end / (duration / 16); // ~60fps

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return <span>{count}{suffix}</span>;
};

const Hero = () => {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-black text-white px-4 sm:px-6 lg:px-10"
    >
      {/* 🌌 PARTICLES BACKGROUND */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        className="absolute inset-0 -z-10"
        options={{
          particles: {
            number: { value: 40 },
            color: { value: "#a855f7" },
            links: { enable: true, color: "#a855f7", opacity: 0.3 },
            move: { enable: true, speed: 1 },
            size: { value: 2 },
          },
        }}
      />

      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute w-[700px] h-[700px] bg-purple-600/20 blur-[180px] top-[-200px] left-[-200px]" />
        <div className="absolute w-[600px] h-[600px] bg-indigo-600/20 blur-[180px] bottom-[-200px] right-[-200px]" />
      </div>

      {/* 🔥 FLOATING BADGES */}

       <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="absolute bottom-16 right-6 lg:right-20 hidden md:block"
      >
        <div className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur-lg border border-white/10 text-sm">
          ⚡ UI/UX + MERN Stack
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute top-16 left-6 lg:left-20 hidden md:block"
      >
        <div className="px-4 py-2 rounded-xl bg-white/10 backdrop-blur-lg border border-white/10 text-sm">
          🚀 SaaS Developer
        </div>
      </motion.div>

     

      {/* 🔥 MAIN CONTENT */}
      <div className="w-full max-w-7xl mx-auto text-center">
        {/* 🔥 NAME */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs sm:text-sm text-gray-400 tracking-widest uppercase"
        >
          MukeshKanna • MERN Stack Developer
        </motion.p>

        {/* 🔥 TYPING ROLE */}
        <p className="mt-3 text-purple-400 text-lg font-medium">
          <Typewriter
            words={[
              "Agricultural Engineer Specialist 🌾",
              "SaaS Developer 🚀",
              "Full Stack Engineer 💻",
              "UI/UX Designer 🎨",
              "Product Builder ⚡",
            ]}
            loop={0}
            cursor
          />
        </p>

        {/* 🔥 HEADLINE */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-4xl font-bold leading-tight mt-4"
        >
          Turning Ideas into{" "}
          <span className="bg-gradient-to-r from-purple-400 to-indigo-500 bg-clip-text text-transparent">
            Scalable SaaS Products
          </span>{" "}
          with Real-World Impact
        </motion.h1>

        {/* 🔥 SUBTEXT */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-gray-400 text-base sm:text-lg max-w-3xl mx-auto"
        >
          I craft high-performance CRM systems, dashboards, and real-time
          applications using MERN stack — blending clean UI, strong UX, and
          scalable backend architecture.
        </motion.p>

        {/* 🔥 TRUST */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center gap-6 mt-8 text-sm text-gray-400 flex-wrap"
        >
          <span>✔ 10+ Projects</span>
          <span>✔ SaaS Applications</span>
          <span>✔ UI/UX Specialist</span>
        </motion.div>

        {/* 🔥 BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
        >
          <a
            href="#projects"
            className="group flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 rounded-xl font-medium hover:scale-105 transition shadow-lg hover:shadow-purple-500/40"
          >
            View Projects
            <FaArrowRight className="group-hover:translate-x-1 transition" />
          </a>

          <a
            href="/resume.pdf"
            className="px-6 py-3 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 transition"
          >
            Download CV
          </a>
        </motion.div>

       {/* 🔥 SOCIAL */}
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.6 }}
  className="flex justify-center gap-6 mt-12 text-2xl text-gray-400"
>
  <a
    href="https://github.com/mukeshkanna11"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-white hover:scale-110 transition"
  >
    <FaGithub />
  </a>

  <a
    href="https://www.linkedin.com/in/mukesh-kanna-632a71273/"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:text-white hover:scale-110 transition"
  >
    <FaLinkedin />
  </a>
</motion.div>

        {/* 🔥 TAGLINE */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-10 text-sm text-gray-500"
        >
          ⚡ Turning ideas into scalable SaaS products
        </motion.div>

        {/* 🔥 FEATURES */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
        >
          {[
            {
              title: "Scalable Architecture",
              desc: "Performance-first backend systems using MERN stack",
            },
            {
              title: "Clean UI/UX",
              desc: "Modern interfaces focused on usability",
            },
            {
              title: "Real-World Products",
              desc: "Solutions solving real business problems",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-lg hover:scale-105 hover:shadow-purple-500/20 transition"
            >
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-gray-400 text-sm mt-2">{item.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* 🔥 STATS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 flex justify-center gap-10 flex-wrap text-center"
        >
          <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-800/20 to-indigo-800/10 backdrop-blur-lg border border-white/10 shadow-lg hover:scale-105 transition-transform">
            <h3 className="text-3xl md:text-3xl font-bold text-purple-400">
              <Counter end={10} />+
            </h3>
            <p className="text-gray-400 text-sm mt-2">Projects Built</p>
          </div>
          <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-800/20 to-indigo-800/10 backdrop-blur-lg border border-white/10 shadow-lg hover:scale-105 transition-transform">
            <h3 className="text-3xl md:text-3xl font-bold text-purple-400">
              <Counter end={100} suffix="%" />
            </h3>
            <p className="text-gray-400 text-sm mt-2">Responsive</p>
          </div>
          <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-800/20 to-indigo-800/10 backdrop-blur-lg border border-white/10 shadow-lg hover:scale-105 transition-transform">
            <h3 className="text-3xl md:text-3xl font-bold text-purple-400">
              <Counter end={3} />+
            </h3>
            <p className="text-gray-400 text-sm mt-2">Years Learning</p>
          </div>
        </motion.div>

        {/* 🔥 USE CASES */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6 }}
          className="mt-16 grid sm:grid-cols-2 md:grid-cols-3 gap-6"
        >
          {[
            "CRM Hoisting Systems",
            "Admin Dashboards",
            "E-Commerce Platforms",
            "Real-Time Apps",
            "Revenue SaaS",
            "API Systems",
          ].map((item, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur hover:scale-105 transition text-sm text-gray-300"
            >
              ⚡ {item}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;