/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { Sparkles, Instagram, Linkedin } from "lucide-react";

export default function App() {
  return (
    <div id="thank-you-page" className="min-h-screen bg-[#000000] text-[#FFFFFF] font-sans antialiased selection:bg-[#A78BFA] selection:text-black relative overflow-x-hidden flex flex-col justify-between">
      
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#512477]/15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-[#A78BFA]/5 blur-[150px] pointer-events-none" />
      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 w-[30vw] h-[30vw] rounded-full bg-violet-600/5 blur-[130px] pointer-events-none" />

      {/* Main Container */}
      <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-20 flex-grow flex flex-col items-center justify-center relative z-10">
        
        {/* Brand Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          id="brand-header" 
          className="flex items-center justify-center gap-2 mb-12 md:mb-16 mx-auto w-fit"
        >
          <div className="w-2.5 h-2.5 rounded-full bg-[#A78BFA] animate-pulse" />
          <span className="text-sm md:text-base font-bold uppercase tracking-[0.25em] text-neutral-300">
            WINEE MEDIA
          </span>
          <div className="w-2.5 h-2.5 rounded-full bg-[#512477]" />
        </motion.div>

        {/* Hero Section */}
        <div className="text-center w-full flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
            id="thank-you-headline"
            className="w-full text-center block text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight bg-gradient-to-b from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent leading-[1.25] md:leading-[1.1] mx-auto"
            style={{ textAlign: 'center' }}
          >
            Thank You for Applying! <span className="inline-block animate-bounce">🙏</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
            id="welcome-subtext"
            className="mt-6 text-center text-sm sm:text-base md:text-lg text-neutral-300 leading-relaxed max-w-md sm:max-w-xl mx-auto font-light"
          >
            Welcome to <span className="text-[#A78BFA] font-medium">Winee Media</span>! 🎉 You have just taken the first step towards building a personal brand that brings paying customers to you.
          </motion.p>
        </div>

        {/* Note / Next Steps Section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
          id="next-steps-card"
          className="mt-12 md:mt-16 w-[92%] sm:w-full max-w-xl bg-neutral-900/40 backdrop-blur-md border border-[#A78BFA]/15 rounded-2xl p-5 sm:p-6 md:p-8 relative overflow-hidden group hover:border-[#A78BFA]/25 transition-all duration-500 shadow-2xl shadow-purple-950/10 mx-auto"
        >
          {/* Subtle top light bar */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#A78BFA]/30 to-transparent" />
          
          <div className="flex flex-col items-center justify-center gap-3 mb-6 sm:mb-8 text-center">
            <div className="p-2 rounded-lg bg-[#512477]/30 border border-[#A78BFA]/20 text-[#A78BFA] w-fit">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-semibold text-neutral-100 tracking-wide uppercase">
              What Happens Next?
            </h3>
          </div>

          <ol className="space-y-6 md:space-y-8 relative text-left">
            {/* Step 1 */}
            <li className="flex items-start gap-3 sm:gap-4 group/item">
              <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#512477]/50 border border-[#A78BFA]/30 flex items-center justify-center font-bold text-xs sm:text-sm text-[#A78BFA] shadow-lg shadow-purple-950/20 group-hover/item:border-[#A78BFA] group-hover/item:text-white transition-all duration-300">
                1
              </div>
              <div className="flex-grow pt-0.5">
                <p className="text-neutral-200 text-sm sm:text-base leading-relaxed font-normal">
                  The meeting link has been sent to your <span className="text-white font-medium underline decoration-[#A78BFA]/40 underline-offset-4">email</span>.
                </p>
              </div>
            </li>

            {/* Step 2 */}
            <li className="flex items-start gap-3 sm:gap-4 group/item">
              <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#512477]/50 border border-[#A78BFA]/30 flex items-center justify-center font-bold text-xs sm:text-sm text-[#A78BFA] shadow-lg shadow-purple-950/20 group-hover/item:border-[#A78BFA] group-hover/item:text-white transition-all duration-300">
                2
              </div>
              <div className="flex-grow pt-0.5">
                <p className="text-neutral-200 text-sm sm:text-base leading-relaxed font-normal">
                  Our team will reach out to you on <span className="text-white font-semibold">WhatsApp</span> before the call to confirm your slot. Be ready at your scheduled time.
                </p>
              </div>
            </li>

            {/* Step 3 */}
            <li className="flex items-start gap-3 sm:gap-4 group/item">
              <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#512477]/50 border border-[#A78BFA]/30 flex items-center justify-center font-bold text-xs sm:text-sm text-[#A78BFA] shadow-lg shadow-purple-950/20 group-hover/item:border-[#A78BFA] group-hover/item:text-white transition-all duration-300">
                3
              </div>
              <div className="flex-grow pt-0.5">
                <p className="text-neutral-200 text-sm sm:text-base leading-relaxed font-normal">
                  Before the call, keep your <span className="text-white font-medium hover:text-[#A78BFA] transition-colors duration-200 inline-flex items-center gap-1">Instagram <Instagram className="w-3.5 h-3.5" /></span> and <span className="text-white font-medium hover:text-[#A78BFA] transition-colors duration-200 inline-flex items-center gap-1">LinkedIn <Linkedin className="w-3.5 h-3.5" /></span> profile links handy so we can review your current presence together.
                </p>
              </div>
            </li>
          </ol>
        </motion.div>

      </div>

      {/* Trust Badge or Minimal Footer */}
      <div className="w-full text-center py-8 text-xs text-neutral-600 font-mono tracking-wider border-t border-neutral-950 select-none pb-8">
        © {new Date().getFullYear()} WINEE MEDIA. ALL RIGHTS RESERVED.
      </div>

    </div>
  );
}
