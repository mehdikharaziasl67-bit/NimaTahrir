"use client";

import { motion } from "framer-motion";

interface BannerProps {
  title: string;
  desc: string;
  cta: string;
}

const Banner: React.FC<BannerProps> = ({ title, desc, cta }) => {
  return (
    <section className="my-16 relative overflow-hidden rounded-3xl">
      {/* Decorative background */}
      <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-amber-400/80 to-orange-500/80"></div>
      
      {/* Animated elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-32 -translate-x-32"></div>
      
      <div className="relative py-16 px-8 md:px-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 drop-shadow-lg">
            {title}
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-md">
            {desc}
          </p>
          <motion.button
            className="px-8 py-4 bg-white text-orange-500 font-bold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 mx-auto"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {cta}
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Banner;