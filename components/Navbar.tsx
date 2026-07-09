// // components/Navbar.tsx
// "use client";
// import { motion, useScroll, useTransform } from "framer-motion";
// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { useMobileSmoothScroll } from '@/hooks/useMobileSmoothScroll';
// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [activeSection, setActiveSection] = useState("home");
//   const [isScrolled, setIsScrolled] = useState(false);
//   const { scrollY } = useScroll();
  
//   const backgroundColor = useTransform(
//     scrollY,
//     [0, 100],
//     ["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0.95)"]
//   );
// const scrollToSection = useMobileSmoothScroll();

//   const backdropBlur = useTransform(
//     scrollY,
//     [0, 100],
//     ["blur(0px)", "blur(12px)"]
//   );

//   const navItems = [
//     { name: "Home", href: "#home", icon: "🏠" },
//     // { name: "About", href: "#about", icon: "👤" },
//     { name: "Skills", href: "#skills", icon: "⚡" },
//     { name: "Certifications", href: "#certifications", icon: "🏆" },
//     { name: "Projects", href: "#projects", icon: "🚀" },
//     { name: "Contact", href: "#contact", icon: "📫" },
//   ];

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 20);
      
//       // Update active section based on scroll position
//       const sections = navItems.map(item => item.href.substring(1));
//       const currentSection = sections.find(section => {
//         const element = document.getElementById(section);
//         if (element) {
//           const rect = element.getBoundingClientRect();
//           return rect.top <= 100 && rect.bottom >= 100;
//         }
//         return false;
//       });
      
//       if (currentSection) {
//         setActiveSection(currentSection);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
//     e.preventDefault();
//     const targetId = href.substring(1); // Remove the #
//     const targetElement = document.getElementById(targetId);
    
//     if (targetElement) {
//       // Close mobile menu first
//       setIsOpen(false);
      
//       // Small delay to ensure menu is closed before scrolling
//       setTimeout(() => {
//         // Get navbar height for offset
//         const navbar = document.querySelector('nav');
//         const navbarHeight = navbar?.offsetHeight || 80;
        
//         // Calculate position with offset
//         const elementPosition = targetElement.getBoundingClientRect().top;
//         const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

//         // Smooth scroll to element
//         window.scrollTo({
//           top: offsetPosition,
//           behavior: "smooth",
//         });
        
//         // Update URL hash without jumping
//         history.pushState(null, "", href);
        
//         // Update active section
//         setActiveSection(targetId);
//       }, 100); // Small delay for mobile
//     }
//   };

//   return (
//     <>
//       <motion.nav
//         style={{
//           backgroundColor,
//           backdropFilter: backdropBlur,
//         }}
//         className="fixed top-0 left-0 right-0 z-50 border-b border-transparent transition-colors duration-300"
//       >
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex items-center justify-between h-16 md:h-20">
//             {/* Logo/Name */}
//             <motion.div
//               initial={{ opacity: 0, x: -20 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.5 }}
//               className="flex-shrink-0"
//             >
//               <a 
//                 href="#home" 
//                 onClick={(e) => handleNavClick(e, "#home")}
//                 className="group flex items-center gap-2"
//               >
//                 <motion.div
//                   whileHover={{ rotate: 360 }}
//                   transition={{ duration: 0.5 }}
//                   className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold"
//                 >
//                   J
//                 </motion.div>
//                 <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
//                   Jossy
//                 </span>
//               </a>
//             </motion.div>

//             {/* Desktop Navigation */}
//             <div className="hidden md:flex items-center space-x-1">
//               {navItems.map((item, index) => (
//                 <motion.div
//                   key={item.name}
//                   initial={{ opacity: 0, y: -20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.5, delay: index * 0.1 }}
//                 >
//                   <a
//                     href={item.href}
//                     onClick={(e) => handleNavClick(e, item.href)}
//                     className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300 group ${
//                       activeSection === item.href.substring(1)
//                         ? "text-white"
//                         : "text-gray-300 hover:text-white"
//                     }`}
//                   >
//                     <span className="relative z-10 flex items-center gap-2">
//                       <span className="text-lg">{item.icon}</span>
//                       {item.name}
//                     </span>
                    
//                     {/* Active indicator */}
//                     {activeSection === item.href.substring(1) && (
//                       <motion.div
//                         layoutId="activeNav"
//                         className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg"
//                         transition={{ type: "spring", stiffness: 380, damping: 30 }}
//                       />
//                     )}
                    
//                     {/* Hover effect */}
//                     <motion.div
//                       className="absolute inset-0 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
//                       whileHover={{ scale: 1.05 }}
//                       transition={{ duration: 0.2 }}
//                     />
//                   </a>
//                 </motion.div>
//               ))}
//             </div>

//             {/* Resume/CV Button */}
//             <motion.div
//               initial={{ opacity: 0, x: 20 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 0.5 }}
//               className="hidden md:block"
//             >
//               <motion.a
//                 href="/resume.pdf"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 className="relative px-5 py-2 rounded-lg overflow-hidden group"
//               >
//                 <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500" />
//                 <span className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
//                 <span className="relative text-white text-sm font-medium flex items-center gap-2">
//                   <span>📄</span>
//                   Resume
//                 </span>
//               </motion.a>
//             </motion.div>

//             {/* Mobile menu button */}
//             <motion.button
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               className="md:hidden relative w-10 h-10 rounded-lg bg-gray-800/50 flex items-center justify-center"
//               onClick={() => setIsOpen(!isOpen)}
//               whileTap={{ scale: 0.95 }}
//               aria-label="Toggle menu"
//             >
//               <div className="w-5 h-5 flex flex-col justify-center gap-1.5">
//                 <motion.span
//                   animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
//                   className="w-full h-0.5 bg-white rounded-full"
//                 />
//                 <motion.span
//                   animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
//                   className="w-full h-0.5 bg-white rounded-full"
//                 />
//                 <motion.span
//                   animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
//                   className="w-full h-0.5 bg-white rounded-full"
//                 />
//               </div>
//             </motion.button>
//           </div>
//         </div>

//         {/* Mobile Navigation Menu */}
//         <motion.div
//           initial={false}
//           animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
//           transition={{ duration: 0.3 }}
//           className="md:hidden overflow-hidden bg-gray-900/95 backdrop-blur-lg border-t border-gray-800"
//         >
//           <div className="px-4 py-4 space-y-2">
//             {navItems.map((item, index) => (
//               <motion.div
//                 key={item.name}
//                 initial={{ x: -20, opacity: 0 }}
//                 animate={isOpen ? { x: 0, opacity: 1 } : {}}
//                 transition={{ delay: index * 0.1 }}
//               >
//                 <a
//                   href={item.href}
//                   onClick={(e) => {
//                     e.preventDefault();
//                     const targetId = item.href.substring(1);
//                     const targetElement = document.getElementById(targetId);
                    
//                     if (targetElement) {
//                       // Close menu
//                       setIsOpen(false);
                      
//                       // Small delay for mobile
//                       setTimeout(() => {
//                         const navbar = document.querySelector('nav');
//                         const navbarHeight = navbar?.offsetHeight || 80;
                        
//                         const elementPosition = targetElement.getBoundingClientRect().top;
//                         const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

//                         window.scrollTo({
//                           top: offsetPosition,
//                           behavior: "smooth",
//                         });
                        
//                         history.pushState(null, "", item.href);
//                         setActiveSection(targetId);
//                       }, 150);
//                     }
//                   }}
//                   className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
//                     activeSection === item.href.substring(1)
//                       ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white"
//                       : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
//                   }`}
//                 >
//                   <span className="text-xl">{item.icon}</span>
//                   <span className="font-medium">{item.name}</span>
                  
//                   {activeSection === item.href.substring(1) && (
//                     <motion.div
//                       layoutId="activeMobileIndicator"
//                       className="ml-auto w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
//                     />
//                   )}
//                 </a>
//               </motion.div>
//             ))}
            
//             {/* Mobile Resume Button */}
//             <motion.a
//               href="/resume.pdf"
//               target="_blank"
//               rel="noopener noreferrer"
//               initial={{ x: -20, opacity: 0 }}
//               animate={isOpen ? { x: 0, opacity: 1 } : {}}
//               transition={{ delay: 0.5 }}
//               className="flex items-center gap-3 px-4 py-3 mt-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-gray-700 text-white"
//               onClick={() => setIsOpen(false)}
//             >
//               <span className="text-xl">📄</span>
//               <span className="font-medium">View Resume</span>
//               <span className="ml-auto text-sm text-gray-400">PDF</span>
//             </motion.a>
//           </div>
//         </motion.div>
//       </motion.nav>

//       {/* Scroll progress indicator */}
//       <motion.div
//         className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 origin-left"
//         style={{ scaleX: useTransform(scrollY, [0, document.body.scrollHeight - window.innerHeight], [0, 1]) }}
//       />
//     </>
//   );
// }

// components/Navbar.tsx
"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useMobileSmoothScroll } from '@/hooks/useMobileSmoothScroll';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  
  // Fix: Use scrollYProgress for the progress bar
  const { scrollYProgress } = useScroll();
  
  const backgroundColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(0, 0, 0, 0)", "rgba(0, 0, 0, 0.95)"]
  );

  const scrollToSection = useMobileSmoothScroll();

  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ["blur(0px)", "blur(12px)"]
  );

  const navItems = [
    { name: "Home", href: "#home", icon: "🏠" },
    { name: "Skills", href: "#skills", icon: "⚡" },
    { name: "Certifications", href: "#certifications", icon: "🏆" },
    { name: "Projects", href: "#projects", icon: "🚀" },
    { name: "Contact", href: "#contact", icon: "📫" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      const sections = navItems.map(item => item.href.substring(1));
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      setIsOpen(false);
      
      setTimeout(() => {
        const navbar = document.querySelector('nav');
        const navbarHeight = navbar?.offsetHeight || 80;
        
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
        
        history.pushState(null, "", href);
        setActiveSection(targetId);
      }, 100);
    }
  };

  return (
    <>
      <motion.nav
        style={{
          backgroundColor,
          backdropFilter: backdropBlur,
        }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-transparent transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo/Name */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex-shrink-0"
            >
              <a 
                href="#home" 
                onClick={(e) => handleNavClick(e, "#home")}
                className="group flex items-center gap-2"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold"
                >
                  J
                </motion.div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">
                  Jossy
                </span>
              </a>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300 group ${
                      activeSection === item.href.substring(1)
                        ? "text-white"
                        : "text-gray-300 hover:text-white"
                    }`}
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      <span className="text-lg">{item.icon}</span>
                      {item.name}
                    </span>
                    
                    {activeSection === item.href.substring(1) && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    
                    <motion.div
                      className="absolute inset-0 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.2 }}
                    />
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Resume/CV Button */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="hidden md:block"
            >
              <motion.a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative px-5 py-2 rounded-lg overflow-hidden group"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500" />
                <span className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative text-white text-sm font-medium flex items-center gap-2">
                  <span>📄</span>
                  Resume
                </span>
              </motion.a>
            </motion.div>

            {/* Mobile menu button */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="md:hidden relative w-10 h-10 rounded-lg bg-gray-800/50 flex items-center justify-center"
              onClick={() => setIsOpen(!isOpen)}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle menu"
            >
              <div className="w-5 h-5 flex flex-col justify-center gap-1.5">
                <motion.span
                  animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  className="w-full h-0.5 bg-white rounded-full"
                />
                <motion.span
                  animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                  className="w-full h-0.5 bg-white rounded-full"
                />
                <motion.span
                  animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  className="w-full h-0.5 bg-white rounded-full"
                />
              </div>
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <motion.div
          initial={false}
          animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden bg-gray-900/95 backdrop-blur-lg border-t border-gray-800"
        >
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ x: -20, opacity: 0 }}
                animate={isOpen ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: index * 0.1 }}
              >
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    const targetId = item.href.substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                      setIsOpen(false);
                      
                      setTimeout(() => {
                        const navbar = document.querySelector('nav');
                        const navbarHeight = navbar?.offsetHeight || 80;
                        
                        const elementPosition = targetElement.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

                        window.scrollTo({
                          top: offsetPosition,
                          behavior: "smooth",
                        });
                        
                        history.pushState(null, "", item.href);
                        setActiveSection(targetId);
                      }, 150);
                    }
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeSection === item.href.substring(1)
                      ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white"
                      : "text-gray-400 hover:bg-gray-800/50 hover:text-white"
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium">{item.name}</span>
                  
                  {activeSection === item.href.substring(1) && (
                    <motion.div
                      layoutId="activeMobileIndicator"
                      className="ml-auto w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                    />
                  )}
                </a>
              </motion.div>
            ))}
            
            {/* Mobile Resume Button */}
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ x: -20, opacity: 0 }}
              animate={isOpen ? { x: 0, opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-3 px-4 py-3 mt-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-gray-700 text-white"
              onClick={() => setIsOpen(false)}
            >
              <span className="text-xl">📄</span>
              <span className="font-medium">View Resume</span>
              <span className="ml-auto text-sm text-gray-400">PDF</span>
            </motion.a>
          </div>
        </motion.div>
      </motion.nav>

      {/* Scroll progress indicator - FIXED: Use scrollYProgress directly */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-50 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 origin-left"
        style={{ scaleX: scrollYProgress }}
      />
    </>
  );
}