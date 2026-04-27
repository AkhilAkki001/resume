"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

export default function Summary() {
  return (
    <AnimatedSection id="summary" className="container">
      <div className="section-header">
        <motion.div
          className="section-tag"
          initial={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.div>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Professional Summary
        </motion.h2>
      </div>

      <motion.div
        className="summary-card"
        initial={{ opacity: 0, y: 40, scale: 0.97, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.01 }}
      >
        <p>
          Self-taught systems thinker and relentless problem solver with
          hands-on experience building n8n workflows for automation and
          deploying AI models for image/video generation on serverless GPUs.
          Excel in troubleshooting complex systems, rapidly prototyping
          full-stack web apps with AI tools like Claude and Cursor, and
          automating content creation. Bias for action, high ambiguity tolerance, and
          proven ability to learn fast while tracing root causes across
          interconnected systems.
        </p>
      </motion.div>
    </AnimatedSection>
  );
}
