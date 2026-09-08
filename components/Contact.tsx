// // components/Contact.tsx
// "use client";
// import { motion, useInView } from "framer-motion";
// import { useRef, useState, FormEvent } from "react";
// import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
// import { HiMail, HiPhone } from "react-icons/hi";
// import { IconType } from "react-icons";

// interface FormData {
//   name: string;
//   email: string;
//   message: string;
// }

// interface ContactMethod {
//   icon: IconType;
//   label: string;
//   value: string;
//   href: string;
// }

// interface SocialLink {
//   icon: IconType;
//   href: string;
//   label: string;
// }

// export default function Contact() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const [formData, setFormData] = useState<FormData>({
//     name: "",
//     email: "",
//     message: ""
//   });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitStatus, setSubmitStatus] = useState<string | null>(null);
  
//   const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

//   // Fix: Added proper type for the event parameter
//   const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     // Simulate form submission
//     await new Promise(resolve => setTimeout(resolve, 1500));
//     setSubmitStatus("success");
//     setIsSubmitting(false);
//     // Reset form after successful submission
//     setFormData({ name: "", email: "", message: "" });
//   };

//   const contactMethods: ContactMethod[] = [
//     { icon: HiMail, label: "Email", value: "yosephdereje77@gmail.com", href: "mailto:yosephdereje77@gmail.com" },
//     { icon: HiPhone, label: "Phone", value: "+1 (251) 913132561", href: "tel:+251913132561" },
//   ];

//   const socialLinks: SocialLink[] = [
//     { icon: FaGithub, href: "https://github.com/yourusername", label: "GitHub" },
//     { icon: FaLinkedin, href: "https://linkedin.com/in/yourusername", label: "LinkedIn" },
//     { icon: FaTwitter, href: "https://twitter.com/yourusername", label: "Twitter" },
//   ];

//   return (
//     <section 
//       id="contact" 
//       ref={sectionRef}
//       className="relative py-32 overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
//     >
//       {/* Animated background */}
//       <div className="absolute inset-0">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.1),transparent_50%)]" />
//       </div>

//       <div className="relative max-w-4xl mx-auto px-4">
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
//             📬 Get in Touch
//           </motion.span>
          
//           <h2 className="text-4xl md:text-5xl font-bold mb-6">
//             <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">
//               Let's Connect
//             </span>
//           </h2>
          
//           <motion.p
//             initial={{ opacity: 0 }}
//             animate={isInView ? { opacity: 1 } : {}}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             className="text-gray-400 max-w-2xl mx-auto"
//           >
//             Interested in collaboration or opportunities? I'd love to hear from you.
//           </motion.p>
//         </motion.div>

//         {/* Contact methods - Added this section that was missing */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.6, delay: 0.3 }}
//           className="grid md:grid-cols-2 gap-6 mb-12"
//         >
//           {contactMethods.map((method, index) => (
//             <motion.a
//               key={method.label}
//               href={method.href}
//               whileHover={{ scale: 1.02, y: -2 }}
//               className="flex items-center gap-4 p-4 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700 hover:border-blue-500 transition-colors group"
//             >
//               <div className="p-3 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg group-hover:from-blue-500/20 group-hover:to-purple-500/20 transition-colors">
//                 <method.icon className="w-5 h-5 text-blue-400" />
//               </div>
//               <div>
//                 <div className="text-sm text-gray-400">{method.label}</div>
//                 <div className="text-white font-medium">{method.value}</div>
//               </div>
//             </motion.a>
//           ))}
//         </motion.div>

//         {/* Contact form */}
//         <motion.form
//           initial={{ opacity: 0, y: 30 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.6, delay: 0.5 }}
//           onSubmit={handleSubmit}
//           className="relative p-8 bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700"
//         >
//           <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-2xl" />
          
//           <div className="relative space-y-6">
//             <div className="grid md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-2">
//                   Your Name
//                 </label>
//                 <input
//                   type="text"
//                   required
//                   value={formData.name}
//                   onChange={(e) => setFormData({ ...formData, name: e.target.value })}
//                   className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white"
//                   placeholder="John Doe"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-300 mb-2">
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   required
//                   value={formData.email}
//                   onChange={(e) => setFormData({ ...formData, email: e.target.value })}
//                   className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white"
//                   placeholder="john@example.com"
//                 />
//               </div>
//             </div>
            
//             <div>
//               <label className="block text-sm font-medium text-gray-300 mb-2">
//                 Message
//               </label>
//               <textarea
//                 required
//                 value={formData.message}
//                 onChange={(e) => setFormData({ ...formData, message: e.target.value })}
//                 rows={5}
//                 className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white resize-none"
//                 placeholder="Tell me about your project or opportunity..."
//               />
//             </div>

//             <motion.button
//               type="submit"
//               disabled={isSubmitting}
//               whileHover={{ scale: 1.02 }}
//               whileTap={{ scale: 0.98 }}
//               className="w-full relative py-4 rounded-lg overflow-hidden group"
//             >
//               <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500" />
//               <span className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
//               <span className="relative text-white font-medium flex items-center justify-center gap-2">
//                 {isSubmitting ? (
//                   <>
//                     <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
//                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
//                       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
//                     </svg>
//                     Sending...
//                   </>
//                 ) : (
//                   'Send Message'
//                 )}
//               </span>
//             </motion.button>

//             {submitStatus === "success" && (
//               <motion.div
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400 text-center"
//               >
//                 Message sent successfully! I'll get back to you soon.
//               </motion.div>
//             )}
//           </div>
//         </motion.form>

//         {/* Social links */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={isInView ? { opacity: 1 } : {}}
//           transition={{ duration: 0.6, delay: 0.8 }}
//           className="flex justify-center gap-6 mt-12"
//         >
//           {socialLinks.map((social, index) => (
//             <motion.a
//               key={social.label}
//               href={social.href}
//               target="_blank"
//               rel="noopener noreferrer"
//               whileHover={{ scale: 1.1, y: -2 }}
//               whileTap={{ scale: 0.95 }}
//               className="p-3 bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700 hover:border-blue-500 transition-colors group"
//             >
//               <social.icon className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
//             </motion.a>
//           ))}
//         </motion.div>
//       </div>
//     </section>
//   );
// }


// components/Contact.tsx
"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState, FormEvent } from "react";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { HiMail, HiPhone } from "react-icons/hi";
import { IconType } from "react-icons";
import emailjs from '@emailjs/browser';

// 🔴 REPLACE THESE 3 VALUES WITH YOUR EMAILJS CREDENTIALS 🔴
// Go to https://www.emailjs.com/ to get these
const EMAILJS_SERVICE_ID = "service_26yi0br";    // Your Service ID
const EMAILJS_TEMPLATE_ID = "template_6kezzgw";   // Your Template ID  
const EMAILJS_PUBLIC_KEY = "WcHdiCqlzhwYcz7eK";   // Your Public Key
// 🔴 END OF CREDENTIALS SECTION 🔴

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface ContactMethod {
  icon: IconType;
  label: string;
  value: string;
  href: string;
}

interface SocialLink {
  icon: IconType;
  href: string;
  label: string;
}

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null);
  
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      const result = await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current!,
        EMAILJS_PUBLIC_KEY
      );
      
      if (result.status === 200) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Email send error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods: ContactMethod[] = [
    { 
      icon: HiMail, 
      label: "Email", 
      value: "yosephdereje77@gmail.com", 
      href: "mailto:yosephdereje77@gmail.com" 
    },
    { 
      icon: HiPhone, 
      label: "Phone", 
      value: "+1 (251) 913132561", 
      href: "tel:+251913132561" 
    },
  ];

  // 🔴 UPDATE THESE SOCIAL MEDIA LINKS 🔴
  const socialLinks: SocialLink[] = [
    { 
      icon: FaGithub, 
      href: "https://github.com/yourusername",  // Change this
      label: "GitHub" 
    },
    { 
      icon: FaLinkedin, 
      href: "https://linkedin.com/in/yourusername",  // Change this
      label: "LinkedIn" 
    },
    { 
      icon: FaTwitter, 
      href: "https://twitter.com/yourusername",  // Change this
      label: "Twitter" 
    },
  ];

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className="relative py-32 overflow-hidden bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
    >
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(168,85,247,0.1),transparent_50%)]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4">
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
            📬 Get in Touch
          </motion.span>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">
              Let's Connect
            </span>
          </h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Interested in collaboration or opportunities? I'd love to hear from you.
          </motion.p>
        </motion.div>

        {/* Contact methods */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid md:grid-cols-2 gap-6 mb-12"
        >
          {contactMethods.map((method) => (
            <motion.a
              key={method.label}
              href={method.href}
              whileHover={{ scale: 1.02, y: -2 }}
              className="flex items-center gap-4 p-4 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700 hover:border-blue-500 transition-colors group"
            >
              <div className="p-3 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg group-hover:from-blue-500/20 group-hover:to-purple-500/20 transition-colors">
                <method.icon className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <div className="text-sm text-gray-400">{method.label}</div>
                <div className="text-white font-medium">{method.value}</div>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Contact form */}
        <motion.form
          ref={formRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          onSubmit={handleSubmit}
          className="relative p-8 bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-2xl" />
          
          <div className="relative space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="from_name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="from_email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Message
              </label>
              <textarea
                name="message"
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={5}
                className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500 transition-colors text-white resize-none"
                placeholder="Tell me about your project or opportunity..."
              />
            </div>

            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full relative py-4 rounded-lg overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500" />
              <span className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative text-white font-medium flex items-center justify-center gap-2">
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </span>
            </motion.button>

            {submitStatus === "success" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400 text-center"
              >
                ✅ Message sent successfully! I'll get back to you soon.
              </motion.div>
            )}

            {submitStatus === "error" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-center"
              >
                ❌ Failed to send message. Please try again later.
              </motion.div>
            )}
          </div>
        </motion.form>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex justify-center gap-6 mt-12"
        >
          {socialLinks.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700 hover:border-blue-500 transition-colors group"
            >
              <social.icon className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}