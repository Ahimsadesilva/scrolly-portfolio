"use client";

import { motion } from "framer-motion";

export default function Overlay() {
  return (
    <div className="absolute top-0 left-0 w-full h-[500vh] pointer-events-none z-10">
      
      {/* Section 1: Intro */}
      <div className="absolute top-[0vh] left-0 w-full h-screen flex items-center justify-center px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          viewport={{ margin: "-10%" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-6xl md:text-9xl font-extrabold text-white tracking-tighter drop-shadow-2xl">
            My Name.
          </h1>
          <p className="text-2xl md:text-5xl text-gray-300 mt-6 tracking-wide drop-shadow-lg">
            Creative Developer.
          </p>
        </motion.div>
      </div>

      {/* Section 2: Statement */}
      <div className="absolute top-[180vh] left-0 w-full h-screen flex items-center justify-start px-8 md:px-24">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ margin: "-20%" }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h2 className="text-5xl md:text-8xl font-bold text-white leading-[1.1] drop-shadow-2xl">
            I build digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
              experiences.
            </span>
          </h2>
        </motion.div>
      </div>

      {/* Section 3: Conclusion */}
      <div className="absolute top-[360vh] left-0 w-full h-screen flex items-center justify-end px-8 md:px-24">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ margin: "-20%" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-right"
        >
          <h2 className="text-5xl md:text-8xl font-bold text-white leading-[1.1] drop-shadow-2xl">
            Bridging design <br />
            and <span className="italic text-gray-400">engineering.</span>
          </h2>
        </motion.div>
      </div>

    </div>
  );
}
