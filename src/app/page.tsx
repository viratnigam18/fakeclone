"use client";

import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import AuthCard from "@/components/AuthCard";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Home() {
  return (
    <main className="relative flex-1 flex flex-col items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-red-50/20 to-purple-100/30 -z-20" />

      {/* Decorative orbs */}
      <div className="absolute top-20 -left-64 w-[600px] h-[600px] bg-purple-200/40 rounded-full blur-[100px] orb-1 -z-10" />
      <div className="absolute top-40 -right-64 w-[600px] h-[600px] bg-red-100/40 rounded-full blur-[100px] orb-2 -z-10" />

      {/* Content */}
      <div className="relative z-10 w-full pt-32 pb-16 px-4 sm:px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto flex flex-col items-center justify-center"
        >
          {/* Pill badge */}
          <motion.div variants={itemVariants} className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8B5CF6] shadow-lg shadow-purple-500/20 text-white">
              <Shield className="w-3.5 h-3.5" strokeWidth={2.5} />
              <span className="text-xs font-semibold tracking-wide">
                Secure Access
              </span>
            </div>
          </motion.div>

          {/* Main heading */}
          <motion.div variants={itemVariants} className="text-center mb-5">
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-tight">
              <span className="text-[#1A202C]">Welcome to Your</span>
              <br />
              <span className="text-[#7180F6]">Health Dashboard</span>
            </h1>
          </motion.div>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-center text-gray-500 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto mb-16 leading-relaxed"
          >
            Access your personalized health insights, AI predictions, and expert recommendations. Your health journey starts here.
          </motion.p>

          {/* Auth Card */}
          <motion.div variants={itemVariants} className="w-full">
            <AuthCard />
          </motion.div>
        </motion.div>
      </div>

    </main>
  );
}
