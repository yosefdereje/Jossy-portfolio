// // app/page.tsx
// "use client";
// import { useEffect, useRef } from "react";
// import { motion, useScroll, useTransform } from "framer-motion";
// import Navbar from "@/components/Navbar";
// import Hero from "@/components/Hero";
// import Skills from "@/components/Skills";
// import Projects from "@/components/Projects";
// import Contact from "@/components/Contact";
// import Footer from "@/components/Footer";
// import Certifications from "./Certifications";


// export default function Home() {
//   const containerRef = useRef(null);
//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start start", "end end"],
//   });

//   // Parallax effects for background elements
//   const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
//   const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [1, 1, 1, 0]);

//   // Smooth scroll to section when clicking nav links
//   useEffect(() => {
//     const handleHashChange = () => {
//       const hash = window.location.hash;
//       if (hash) {
//         const element = document.querySelector(hash);
//         if (element) {
//           element.scrollIntoView({ behavior: "smooth" });
//         }
//       }
//     };

//     handleHashChange();
//     window.addEventListener("hashchange", handleHashChange);
//     return () => window.removeEventListener("hashchange", handleHashChange);
//   }, []);

//   return (
//     <>
//       <Navbar />
      
//       {/* Animated background that follows scroll */}
//       <motion.div
//         style={{ y: backgroundY, opacity }}
//         className="fixed inset-0 pointer-events-none z-0"
//       >
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.05),transparent_50%)]" />
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.05),transparent_50%)]" />
//       </motion.div>

//       {/* Main content with section indicators */}
//       <main ref={containerRef} className="relative z-10">
//         {/* Section progress indicator */}
//         <div className="fixed left-4 top-1/2 -translate-y-1/2 z-30 hidden lg:block">
//           <div className="flex flex-col gap-3">
//             {["home", "skills", "certifications", "projects", "contact"].map(
//               (section, index) => {
//                 const sectionProgress = useTransform(
//                   scrollYProgress,
//                   [index / 5, (index + 1) / 5],
//                   [0, 1]
//                 );
//                 const sectionOpacity = useTransform(
//                   sectionProgress,
//                   [0, 0.5, 1],
//                   [0.3, 1, 0.3]
//                 );

//                 return (
//                   <motion.button
//                     key={section}
//                     style={{ opacity: sectionOpacity }}
//                     whileHover={{ scale: 1.2 }}
//                     whileTap={{ scale: 0.9 }}
//                     onClick={() => {
//                       document
//                         .getElementById(section)
//                         ?.scrollIntoView({ behavior: "smooth" });
//                     }}
//                     className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 cursor-pointer"
//                   />
//                 );
//               }
//             )}
//           </div>
//         </div>

//         {/* Sections with padding for navbar */}
//         <div className="space-y-8">
//           <section id="home" className="pt-16">
//             <Hero />
//           </section>
          
//           <section id="skills">
//             <Skills />
//           </section>
//            <section id="certifications">
//             <Certifications />
//           </section>
          
//           <section id="projects">
//             <Projects />
//           </section>
          
//           <section id="contact">
//             <Contact />
//           </section>
//         </div>
//       </main>

//       <Footer />

//       {/* Keyboard shortcuts hint */}
//       <div className="fixed bottom-4 left-4 bg-gray-800/50 backdrop-blur-sm rounded-lg px-3 py-1.5 text-xs text-gray-400 hidden md:block z-30">
//         <kbd className="px-1.5 py-0.5 bg-gray-700 rounded text-white">↑</kbd> scroll up •{' '}
//         <kbd className="px-1.5 py-0.5 bg-gray-700 rounded text-white">↓</kbd> scroll down •{' '}
//         <kbd className="px-1.5 py-0.5 bg-gray-700 rounded text-white">Tab</kbd> navigate
//       </div>
//     </>
//   );
// }
// components/ClientLayout.tsx
'use client';

import { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ClientLayoutProps {
  children: ReactNode;
}

export default function ClientLayout({ children }: ClientLayoutProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}