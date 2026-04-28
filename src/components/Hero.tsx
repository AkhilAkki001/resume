"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import CustomCursor from "@/components/CustomCursor";
import RainParticles from "@/components/RainParticles";

const FluidRipple = dynamic(() => import("@/components/FluidRipple"), { ssr: false });

export default function Hero() {
  return (
    <header className="hero hero-fluid" id="top">
      <FluidRipple />
      <RainParticles />
      <CustomCursor />

      {/* Hidden semantic title for SEO/accessibility — visual title is baked into the ripple canvas */}
      <h1 className="visually-hidden">Akhil Gurijala — AI Systems Engineer &amp; Vibe Coder</h1>

      <div className="hero-fluid-overlay">
        <motion.div
          className="contact-blobs"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <motion.a
            href="tel:+918328573075"
            className="contact-blob"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Call +91 8328573075"
          >
            <span className="contact-blob-inner">
              <i className="fas fa-phone" />
            </span>
            <span className="contact-blob-label">+91 8328573075</span>
            {/* Animated ring pulses */}
            <span className="contact-blob-ring contact-blob-ring-1" />
            <span className="contact-blob-ring contact-blob-ring-2" />
          </motion.a>

          <motion.a
            href="mailto:akhilgurijala1@gmail.com"
            className="contact-blob"
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Email akhilgurijala1@gmail.com"
          >
            <span className="contact-blob-inner">
              <i className="fas fa-envelope" />
            </span>
            <span className="contact-blob-label">akhilgurijala1@gmail.com</span>
            {/* Animated ring pulses */}
            <span className="contact-blob-ring contact-blob-ring-1" />
            <span className="contact-blob-ring contact-blob-ring-2" />
          </motion.a>
        </motion.div>
      </div>
    </header>
  );
}
