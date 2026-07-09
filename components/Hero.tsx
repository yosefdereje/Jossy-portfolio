// components/Hero.tsx
"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState, useRef, MouseEvent } from "react";
import { TypeAnimation } from 'react-type-animation';
import Image from "next/image";

// Add this interface for type safety
interface MousePosition {
  x: number;
  y: number;
}

export default function Hero() {
  const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 100]);

  useEffect(() => {
    // Fix: Added proper type for the event parameter
    const handleMouseMove = (e: MouseEvent | globalThis.MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    // Use a type assertion for the event listener
    const mouseMoveHandler = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", mouseMoveHandler as any);
    return () => window.removeEventListener("mousemove", mouseMoveHandler as any);
  }, []);

  const floatingIcons = [
    { icon: "⚛️", delay: 0, duration: 20, x: "15%", y: "20%" },
    { icon: "🚀", delay: 2, duration: 18, x: "85%", y: "30%" },
    { icon: "💻", delay: 1, duration: 22, x: "10%", y: "70%" },
    { icon: "⚡", delay: 3, duration: 25, x: "90%", y: "80%" },
    { icon: "🎨", delay: 4, duration: 15, x: "75%", y: "15%" },
  ];

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center text-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900"
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full"
            initial={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
            }}
            animate={{
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
              y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1000),
              transition: {
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear",
              },
            }}
          />
        ))}
      </div>

      {/* Floating icons with parallax */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          className="absolute text-4xl opacity-20 pointer-events-none"
          style={{
            left: item.x,
            top: item.y,
            x: mousePosition.x,
            y: mousePosition.y,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {item.icon}
        </motion.div>
      ))}

      {/* Main content with parallax */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 px-4 w-full"
      >
        <div className="max-w-6xl mx-auto">
          {/* OPTION 1: Photo on the side (for larger screens) */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left side - Photo */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/3 relative"
              style={{ scale: imageScale, y: imageY }}
            >
              {/* Animated gradient border */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 mx-auto">
                <motion.div
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    filter: "blur(8px)",
                  }}
                />
                
                {/* Photo container */}
                <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-gray-800 bg-gray-800">
                  <Image
                    src="/profile.JPG"
                    alt="Jossy"
                    fill
                    className="object-cover hover:scale-110 transition-transform duration-500"
                    priority
                  />
                </div>

                {/* Status badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1, type: "spring" }}
                  className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-full text-sm font-medium whitespace-nowrap"
                >
                  🟢 Available for work
                </motion.div>
              </div>
            </motion.div>

            {/* Right side - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:w-2/3 text-center lg:text-left"
            >
              {/* Animated greeting */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-4"
              >
                <span className="inline-block px-4 py-2 bg-blue-500/10 rounded-full text-blue-400 text-sm font-mono">
                  👋 Welcome to my digital space
                </span>
              </motion.div>

              {/* Main title with gradient animation */}
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-5xl md:text-7xl font-bold mb-6"
              >
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text bg-300% animate-gradient">
                  Hi, I'm Jossy
                </span>
              </motion.h1>

              {/* Animated role text */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl md:text-2xl text-gray-300 mb-4"
              >
                <TypeAnimation
                  sequence={[
                    'Full Stack Developer',
                    2000,
                    'Video Editor',
                    2000,
                    'System Architect',
                    2000,
                    'UI/UX Enthusiast',
                    2000,
                    'Problem Solver',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="font-mono"
                />
              </motion.div>

              {/* Description with staggered animation */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-gray-400 text-lg max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed"
              >
                <span className="block mb-2">
                  Crafting scalable web systems, seamless API integrations,
                </span>
                <span className="block">
                  and engaging modern frontend experiences.
                </span>
              </motion.p>

              {/* CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
              >
                <motion.a
                  href="#projects"
                  className="group relative px-8 py-3 rounded-lg overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"></span>
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  <span className="relative text-white font-medium">View My Work</span>
                </motion.a>

                <motion.a
                  href="#contact"
                  className="group relative px-8 py-3 rounded-lg border border-gray-600 hover:border-blue-500 transition-colors overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.span
                    className="absolute inset-0 bg-blue-500/10"
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative text-gray-300 group-hover:text-white transition-colors">
                    Let's Connect
                  </span>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-blue-400 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}