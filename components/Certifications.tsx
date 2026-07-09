// // components/Certifications.tsx
// "use client";
// import { motion, useInView } from "framer-motion";
// import { useRef, useState } from "react";
// import Image from "next/image";
// import { HiOutlineExternalLink, HiOutlineBadgeCheck } from "react-icons/hi";
// import { FaAws, FaMicrosoft, FaGoogle, FaJs, FaReact } from "react-icons/fa";
// import { SiMongodb, SiDocker, SiOracle, SiCisco } from "react-icons/si";

// export default function Certifications() {
//   const sectionRef = useRef(null);
//   const [activeFilter, setActiveFilter] = useState("all");
//   const [selectedCert, setSelectedCert] = useState(null);
//   const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

//   const certifications = [
//     {
//       id: 1,
//       name: "AWS Certified Solutions Architect",
//       issuer: "Amazon Web Services",
//       date: "2024",
//       credentialId: "AWS-12345-67890",
//       link: "https://aws.amazon.com/verification",
//       icon: FaAws,
//       color: "from-orange-500 to-yellow-500",
//       category: "cloud",
//       skills: ["Cloud Architecture", "AWS", "Infrastructure"],
//       description: "Design distributed systems on AWS",
//       image: "/certs/aws-solutions-architect.jpg", // Add your cert image
//     },
//     {
//       id: 2,
//       name: "MongoDB Certified Developer",
//       issuer: "MongoDB University",
//       date: "2023",
//       credentialId: "MDB-98765-43210",
//       link: "https://mongodb.com/verification",
//       icon: SiMongodb,
//       color: "from-green-500 to-emerald-500",
//       category: "database",
//       skills: ["MongoDB", "NoSQL", "Data Modeling"],
//       description: "Expert in MongoDB development and optimization",
//     },
//     {
//       id: 3,
//       name: "Meta Full Stack Developer",
//       issuer: "Meta",
//       date: "2024",
//       credentialId: "META-54321-09876",
//       link: "https://coursera.org/verify/meta",
//       icon: FaReact,
//       color: "from-blue-500 to-cyan-500",
//       category: "development",
//       skills: ["React", "Node.js", "Full Stack"],
//       description: "Professional certificate in full stack development",
//     },
//     {
//       id: 4,
//       name: "Docker Certified Associate",
//       issuer: "Docker",
//       date: "2023",
//       credentialId: "DOCK-13579-24680",
//       link: "https://docker.com/certification",
//       icon: SiDocker,
//       color: "from-blue-400 to-indigo-500",
//       category: "devops",
//       skills: ["Containerization", "Docker", "Microservices"],
//       description: "Certified Docker container professional",
//     },
//     {
//       id: 5,
//       name: "Microsoft Certified: Azure Developer",
//       issuer: "Microsoft",
//       date: "2024",
//       credentialId: "MS-11223-44556",
//       link: "https://learn.microsoft.com/verify",
//       icon: FaMicrosoft,
//       color: "from-blue-600 to-purple-600",
//       category: "cloud",
//       skills: ["Azure", "Cloud Development", ".NET"],
//       description: "Design and build cloud solutions on Azure",
//     },
//     {
//       id: 6,
//       name: "Google Professional Cloud Architect",
//       issuer: "Google Cloud",
//       date: "2023",
//       credentialId: "GCP-99887-66554",
//       link: "https://cloud.google.com/certification",
//       icon: FaGoogle,
//       color: "from-blue-500 to-green-500",
//       category: "cloud",
//       skills: ["GCP", "Cloud Architecture", "DevOps"],
//       description: "Design and manage GCP solutions",
//     },
//     {
//       id: 7,
//       name: "JavaScript Professional",
//       issuer: "W3Schools",
//       date: "2023",
//       credentialId: "JS-44556-77889",
//       link: "https://w3schools.com/certification",
//       icon: FaJs,
//       color: "from-yellow-400 to-orange-500",
//       category: "development",
//       skills: ["JavaScript", "ES6", "DOM"],
//       description: "Advanced JavaScript programming certification",
//     },
//     {
//       id: 8,
//       name: "Oracle Certified Professional",
//       issuer: "Oracle University",
//       date: "2022",
//       credentialId: "ORA-33445-66778",
//       link: "https://education.oracle.com",
//       icon: SiOracle,
//       color: "from-red-500 to-pink-500",
//       category: "database",
//       skills: ["SQL", "Oracle DB", "Database Administration"],
//       description: "Oracle database professional certification",
//     },
//   ];

//   const categories = [
//     { name: "all", label: "All Certifications", count: certifications.length },
//     { name: "cloud", label: "Cloud", count: certifications.filter(c => c.category === "cloud").length },
//     { name: "development", label: "Development", count: certifications.filter(c => c.category === "development").length },
//     { name: "database", label: "Database", count: certifications.filter(c => c.category === "database").length },
//     { name: "devops", label: "DevOps", count: certifications.filter(c => c.category === "devops").length },
//   ];

//   const filteredCerts = activeFilter === "all" 
//     ? certifications 
//     : certifications.filter(cert => cert.category === activeFilter);

//   return (
//     <section 
//       id="certifications" 
//       ref={sectionRef}
//       className="relative py-32 overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
//     >
//       {/* Background decorations */}
//       <div className="absolute inset-0">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.1),transparent_50%)]" />
//       </div>

//       {/* Animated grid background */}
//       <div className="absolute inset-0 opacity-5">
//         <svg className="w-full h-full">
//           <defs>
//             <pattern id="cert-grid" width="50" height="50" patternUnits="userSpaceOnUse">
//               <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#cert-grid)" />
//         </svg>
//       </div>

//       <div className="relative max-w-7xl mx-auto px-4">
//         {/* Section header */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.6 }}
//           className="text-center mb-16"
//         >
//           <motion.span
//             initial={{ opacity: 0, scale: 0.5 }}
//             animate={isInView ? { opacity: 1, scale: 1 } : {}}
//             transition={{ duration: 0.5 }}
//             className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full text-blue-400 text-sm font-mono mb-4"
//           >
//             🏆 Professional Credentials
//           </motion.span>
          
//           <h2 className="text-4xl md:text-5xl font-bold mb-6">
//             <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">
//               Certifications
//             </span>
//           </h2>
          
//           <motion.p
//             initial={{ opacity: 0 }}
//             animate={isInView ? { opacity: 1 } : {}}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             className="text-gray-400 max-w-2xl mx-auto"
//           >
//             Industry-recognized certifications demonstrating my expertise and commitment to excellence
//           </motion.p>
//         </motion.div>

//         {/* Category filters */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.6, delay: 0.3 }}
//           className="flex flex-wrap justify-center gap-3 mb-12"
//         >
//           {categories.map((category, index) => (
//             <motion.button
//               key={category.name}
//               whileHover={{ scale: 1.05, y: -2 }}
//               whileTap={{ scale: 0.95 }}
//               onClick={() => setActiveFilter(category.name)}
//               className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
//                 activeFilter === category.name
//                   ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25"
//                   : "bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-700"
//               }`}
//             >
//               <span>{category.label}</span>
//               <span className={`text-sm px-2 py-0.5 rounded-full ${
//                 activeFilter === category.name
//                   ? "bg-white/20 text-white"
//                   : "bg-gray-700 text-gray-400"
//               }`}>
//                 {category.count}
//               </span>
//             </motion.button>
//           ))}
//         </motion.div>

//         {/* Certifications grid */}
//         <motion.div
//           key={activeFilter}
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//           className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
//         >
//           {filteredCerts.map((cert, index) => {
//             const Icon = cert.icon;
            
//             return (
//               <motion.div
//                 key={cert.id}
//                 initial={{ opacity: 0, scale: 0.8 }}
//                 animate={isInView ? { opacity: 1, scale: 1 } : {}}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//                 whileHover={{ y: -5, scale: 1.02 }}
//                 onClick={() => setSelectedCert(cert)}
//                 className="group relative cursor-pointer"
//               >
//                 {/* Gradient border effect */}
//                 <div className={`absolute -inset-0.5 bg-gradient-to-r ${cert.color} rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur`} />
                
//                 <div className="relative bg-gray-800/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700 group-hover:border-transparent transition-all duration-300">
//                   {/* Issuer icon */}
//                   <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${cert.color} bg-opacity-10 flex items-center justify-center mb-4`}>
//                     <Icon className="w-6 h-6 text-white" />
//                   </div>

//                   {/* Certification name */}
//                   <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">
//                     {cert.name}
//                   </h3>

//                   {/* Issuer and date */}
//                   <div className="flex items-center justify-between mb-4">
//                     <span className="text-sm text-gray-400">{cert.issuer}</span>
//                     <span className="text-sm font-mono text-blue-400">{cert.date}</span>
//                   </div>

//                   {/* Skills tags */}
//                   <div className="flex flex-wrap gap-2 mb-4">
//                     {cert.skills.slice(0, 2).map((skill, i) => (
//                       <span
//                         key={i}
//                         className="px-2 py-1 bg-gray-700/50 rounded text-xs text-gray-300"
//                       >
//                         {skill}
//                       </span>
//                     ))}
//                     {cert.skills.length > 2 && (
//                       <span className="px-2 py-1 bg-gray-700/50 rounded text-xs text-gray-300">
//                         +{cert.skills.length - 2}
//                       </span>
//                     )}
//                   </div>

//                   {/* Verification badge */}
//                   <div className="flex items-center justify-between pt-4 border-t border-gray-700">
//                     <div className="flex items-center gap-1 text-xs text-gray-400">
//                       <HiOutlineBadgeCheck className="w-4 h-4 text-blue-400" />
//                       Verified
//                     </div>
//                     <motion.a
//                       href={cert.link}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       onClick={(e) => e.stopPropagation()}
//                       className="text-gray-400 hover:text-blue-400 transition-colors"
//                       whileHover={{ scale: 1.1 }}
//                     >
//                       <HiOutlineExternalLink className="w-4 h-4" />
//                     </motion.a>
//                   </div>
//                 </div>
//               </motion.div>
//             );
//           })}
//         </motion.div>

//         {/* Featured certification counter */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={isInView ? { opacity: 1 } : {}}
//           transition={{ duration: 0.8, delay: 0.8 }}
//           className="mt-16 text-center"
//         >
//           <div className="inline-flex items-center gap-8 p-6 bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700">
//             <div className="text-left">
//               <div className="text-3xl font-bold text-white">{certifications.length}+</div>
//               <div className="text-sm text-gray-400">Professional Certifications</div>
//             </div>
//             <div className="w-px h-12 bg-gray-700" />
//             <div className="text-left">
//               <div className="text-3xl font-bold text-white">
//                 {certifications.filter(c => c.date === "2024").length}
//               </div>
//               <div className="text-sm text-gray-400">Earned in 2024</div>
//             </div>
//             <div className="w-px h-12 bg-gray-700" />
//             <div className="text-left">
//               <div className="text-3xl font-bold text-white">
//                 {new Set(certifications.map(c => c.issuer)).size}
//               </div>
//               <div className="text-sm text-gray-400">Vendors</div>
//             </div>
//           </div>
//         </motion.div>
//       </div>

//       {/* Certification detail modal */}
//       {selectedCert && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
//           onClick={() => setSelectedCert(null)}
//         >
//           <motion.div
//             initial={{ scale: 0.9, y: 20 }}
//             animate={{ scale: 1, y: 0 }}
//             exit={{ scale: 0.9, y: 20 }}
//             className="relative max-w-2xl w-full bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden"
//             onClick={(e) => e.stopPropagation()}
//           >
//             {/* Gradient header */}
//             <div className={`h-2 bg-gradient-to-r ${selectedCert.color}`} />
            
//             <div className="p-8">
//               {/* Close button */}
//               <button
//                 onClick={() => setSelectedCert(null)}
//                 className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
//               >
//                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
//                 </svg>
//               </button>

//               {/* Certification details */}
//               <div className="flex items-start gap-4 mb-6">
//                 <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${selectedCert.color} bg-opacity-10 flex items-center justify-center`}>
//                   <selectedCert.icon className="w-8 h-8 text-white" />
//                 </div>
//                 <div>
//                   <h3 className="text-2xl font-bold text-white mb-2">{selectedCert.name}</h3>
//                   <p className="text-gray-400">{selectedCert.issuer} • {selectedCert.date}</p>
//                 </div>
//               </div>

//               {/* Description */}
//               <p className="text-gray-300 mb-6">{selectedCert.description}</p>

//               {/* Credential ID */}
//               <div className="mb-6 p-4 bg-gray-700/30 rounded-lg border border-gray-600">
//                 <div className="text-sm text-gray-400 mb-1">Credential ID</div>
//                 <div className="text-lg font-mono text-blue-400">{selectedCert.credentialId}</div>
//               </div>

//               {/* Skills */}
//               <div className="mb-6">
//                 <h4 className="text-sm font-semibold text-gray-400 mb-3">Skills Covered</h4>
//                 <div className="flex flex-wrap gap-2">
//                   {selectedCert.skills.map((skill, index) => (
//                     <span
//                       key={index}
//                       className="px-3 py-1 bg-gray-700/50 rounded-lg text-sm text-gray-300"
//                     >
//                       {skill}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               {/* Verify button */}
//               <motion.a
//                 href={selectedCert.link}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//                 className={`inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${selectedCert.color} rounded-lg text-white font-medium`}
//               >
//                 <HiOutlineExternalLink className="w-5 h-5" />
//                 Verify Certification
//               </motion.a>
//             </div>
//           </motion.div>
//         </motion.div>
//       )}
//     </section>
//   );
// }

// components/Certifications.tsx
"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import { HiOutlineExternalLink, HiOutlineBadgeCheck } from "react-icons/hi";
import { FaAws, FaMicrosoft, FaGoogle, FaJs, FaReact } from "react-icons/fa";
import { SiMongodb, SiDocker, SiOracle, SiCisco } from "react-icons/si";
import { IconType } from "react-icons";

// Define the Certification type
interface Certification {
  id: number;
  name: string;
  issuer: string;
  date: string;
  credentialId: string;
  link: string;
  icon: IconType;
  color: string;
  category: string;
  skills: string[];
  description: string;
  image?: string; // Made optional since not all certs have it
}

export default function Certifications() {
  const sectionRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState("all");
  // Fix: Type the state to accept Certification or null
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 });

  const certifications: Certification[] = [
    {
      id: 1,
      name: "AWS Certified Solutions Architect",
      issuer: "Amazon Web Services",
      date: "2024",
      credentialId: "AWS-12345-67890",
      link: "https://aws.amazon.com/verification",
      icon: FaAws,
      color: "from-orange-500 to-yellow-500",
      category: "cloud",
      skills: ["Cloud Architecture", "AWS", "Infrastructure"],
      description: "Design distributed systems on AWS",
      image: "/certs/aws-solutions-architect.jpg",
    },
    {
      id: 2,
      name: "MongoDB Certified Developer",
      issuer: "MongoDB University",
      date: "2023",
      credentialId: "MDB-98765-43210",
      link: "https://mongodb.com/verification",
      icon: SiMongodb,
      color: "from-green-500 to-emerald-500",
      category: "database",
      skills: ["MongoDB", "NoSQL", "Data Modeling"],
      description: "Expert in MongoDB development and optimization",
    },
    {
      id: 3,
      name: "Meta Full Stack Developer",
      issuer: "Meta",
      date: "2024",
      credentialId: "META-54321-09876",
      link: "https://coursera.org/verify/meta",
      icon: FaReact,
      color: "from-blue-500 to-cyan-500",
      category: "development",
      skills: ["React", "Node.js", "Full Stack"],
      description: "Professional certificate in full stack development",
    },
    {
      id: 4,
      name: "Docker Certified Associate",
      issuer: "Docker",
      date: "2023",
      credentialId: "DOCK-13579-24680",
      link: "https://docker.com/certification",
      icon: SiDocker,
      color: "from-blue-400 to-indigo-500",
      category: "devops",
      skills: ["Containerization", "Docker", "Microservices"],
      description: "Certified Docker container professional",
    },
    {
      id: 5,
      name: "Microsoft Certified: Azure Developer",
      issuer: "Microsoft",
      date: "2024",
      credentialId: "MS-11223-44556",
      link: "https://learn.microsoft.com/verify",
      icon: FaMicrosoft,
      color: "from-blue-600 to-purple-600",
      category: "cloud",
      skills: ["Azure", "Cloud Development", ".NET"],
      description: "Design and build cloud solutions on Azure",
    },
    {
      id: 6,
      name: "Google Professional Cloud Architect",
      issuer: "Google Cloud",
      date: "2023",
      credentialId: "GCP-99887-66554",
      link: "https://cloud.google.com/certification",
      icon: FaGoogle,
      color: "from-blue-500 to-green-500",
      category: "cloud",
      skills: ["GCP", "Cloud Architecture", "DevOps"],
      description: "Design and manage GCP solutions",
    },
    {
      id: 7,
      name: "JavaScript Professional",
      issuer: "W3Schools",
      date: "2023",
      credentialId: "JS-44556-77889",
      link: "https://w3schools.com/certification",
      icon: FaJs,
      color: "from-yellow-400 to-orange-500",
      category: "development",
      skills: ["JavaScript", "ES6", "DOM"],
      description: "Advanced JavaScript programming certification",
    },
    {
      id: 8,
      name: "Oracle Certified Professional",
      issuer: "Oracle University",
      date: "2022",
      credentialId: "ORA-33445-66778",
      link: "https://education.oracle.com",
      icon: SiOracle,
      color: "from-red-500 to-pink-500",
      category: "database",
      skills: ["SQL", "Oracle DB", "Database Administration"],
      description: "Oracle database professional certification",
    },
  ];

  const categories = [
    { name: "all", label: "All Certifications", count: certifications.length },
    { name: "cloud", label: "Cloud", count: certifications.filter(c => c.category === "cloud").length },
    { name: "development", label: "Development", count: certifications.filter(c => c.category === "development").length },
    { name: "database", label: "Database", count: certifications.filter(c => c.category === "database").length },
    { name: "devops", label: "DevOps", count: certifications.filter(c => c.category === "devops").length },
  ];

  const filteredCerts = activeFilter === "all" 
    ? certifications 
    : certifications.filter(cert => cert.category === activeFilter);

  return (
    <section 
      id="certifications" 
      ref={sectionRef}
      className="relative py-32 overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
    >
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.1),transparent_50%)]" />
      </div>

      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full">
          <defs>
            <pattern id="cert-grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cert-grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full text-blue-400 text-sm font-mono mb-4"
          >
            🏆 Professional Credentials
          </motion.span>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">
              Certifications
            </span>
          </h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Industry-recognized certifications demonstrating my expertise and commitment to excellence
          </motion.p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.name}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(category.name)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${
                activeFilter === category.name
                  ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25"
                  : "bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-700"
              }`}
            >
              <span>{category.label}</span>
              <span className={`text-sm px-2 py-0.5 rounded-full ${
                activeFilter === category.name
                  ? "bg-white/20 text-white"
                  : "bg-gray-700 text-gray-400"
              }`}>
                {category.count}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Certifications grid */}
        <motion.div
          key={activeFilter}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredCerts.map((cert, index) => {
            const Icon = cert.icon;
            
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                onClick={() => setSelectedCert(cert)} // Now works correctly
                className="group relative cursor-pointer"
              >
                {/* Gradient border effect */}
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${cert.color} rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur`} />
                
                <div className="relative bg-gray-800/90 backdrop-blur-sm p-6 rounded-xl border border-gray-700 group-hover:border-transparent transition-all duration-300">
                  {/* Issuer icon */}
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${cert.color} bg-opacity-10 flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Certification name */}
                  <h3 className="text-lg font-semibold text-white mb-2 line-clamp-2">
                    {cert.name}
                  </h3>

                  {/* Issuer and date */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-400">{cert.issuer}</span>
                    <span className="text-sm font-mono text-blue-400">{cert.date}</span>
                  </div>

                  {/* Skills tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {cert.skills.slice(0, 2).map((skill, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-gray-700/50 rounded text-xs text-gray-300"
                      >
                        {skill}
                      </span>
                    ))}
                    {cert.skills.length > 2 && (
                      <span className="px-2 py-1 bg-gray-700/50 rounded text-xs text-gray-300">
                        +{cert.skills.length - 2}
                      </span>
                    )}
                  </div>

                  {/* Verification badge */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <HiOutlineBadgeCheck className="w-4 h-4 text-blue-400" />
                      Verified
                    </div>
                    <motion.a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-gray-400 hover:text-blue-400 transition-colors"
                      whileHover={{ scale: 1.1 }}
                    >
                      <HiOutlineExternalLink className="w-4 h-4" />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Featured certification counter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-8 p-6 bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700">
            <div className="text-left">
              <div className="text-3xl font-bold text-white">{certifications.length}+</div>
              <div className="text-sm text-gray-400">Professional Certifications</div>
            </div>
            <div className="w-px h-12 bg-gray-700" />
            <div className="text-left">
              <div className="text-3xl font-bold text-white">
                {certifications.filter(c => c.date === "2024").length}
              </div>
              <div className="text-sm text-gray-400">Earned in 2024</div>
            </div>
            <div className="w-px h-12 bg-gray-700" />
            <div className="text-left">
              <div className="text-3xl font-bold text-white">
                {new Set(certifications.map(c => c.issuer)).size}
              </div>
              <div className="text-sm text-gray-400">Vendors</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Certification detail modal */}
      {selectedCert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setSelectedCert(null)}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="relative max-w-2xl w-full bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Gradient header */}
            <div className={`h-2 bg-gradient-to-r ${selectedCert.color}`} />
            
            <div className="p-8">
              {/* Close button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Certification details */}
              <div className="flex items-start gap-4 mb-6">
                <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${selectedCert.color} bg-opacity-10 flex items-center justify-center`}>
                  <selectedCert.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">{selectedCert.name}</h3>
                  <p className="text-gray-400">{selectedCert.issuer} • {selectedCert.date}</p>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-6">{selectedCert.description}</p>

              {/* Credential ID */}
              <div className="mb-6 p-4 bg-gray-700/30 rounded-lg border border-gray-600">
                <div className="text-sm text-gray-400 mb-1">Credential ID</div>
                <div className="text-lg font-mono text-blue-400">{selectedCert.credentialId}</div>
              </div>

              {/* Skills */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-400 mb-3">Skills Covered</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedCert.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-700/50 rounded-lg text-sm text-gray-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Verify button */}
              <motion.a
                href={selectedCert.link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${selectedCert.color} rounded-lg text-white font-medium`}
              >
                <HiOutlineExternalLink className="w-5 h-5" />
                Verify Certification
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}