"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { StaggerContainer, StaggerItem } from "./AnimatedSection";

const experiences = [
  {
    icon: "fas fa-robot",
    title: "Automation Expert",
    description:
      "Built n8n workflows to streamline complex processes, integrating APIs for efficient, scalable operations.",
  },
  {
    icon: "fas fa-image",
    title: "AI Image/Video Specialist",
    description:
      "Explored open-source models (Flux, Z-Image-Turbo, WAN, LTX-2.3); deployed them in web apps via Modal's serverless GPUs for on-demand generation.",
  },
  {
    icon: "fas fa-cogs",
    title: "Agentic Automation",
    description:
      "Currently running Hermes/OpenClaw agent suite for fully automated content creation pipelines.",
  },
  {
    icon: "fas fa-brain",
    title: "Systems Thinker",
    description:
      "Holds intricate AI/ML deployment stacks in mind, debugging from model inference to frontend delivery.",
  },
  {
    icon: "fas fa-bolt",
    title: "Fast Learner & AI-Native",
    description:
      "Masters tools (React, Next.js, Convex, Stripe) quickly; uses AI as force multiplier for features and fixes.",
  },
  {
    icon: "fas fa-fire",
    title: "Resilient Problem Solver",
    description:
      "Pivots through failures in GPU scaling and workflow dead ends, shipping iterative solutions.",
  },
];

export default function Experience() {
  return (
    <AnimatedSection id="experience" className="container">
      <div className="section-header">
        <motion.div
          className="section-tag"
          initial={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          What I Do
        </motion.div>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Key Qualities & Experience
        </motion.h2>
      </div>

      <StaggerContainer className="card-grid">
        {experiences.map((exp) => (
          <StaggerItem key={exp.title}>
            <motion.div
              className="card"
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="card-icon">
                <i className={exp.icon} />
              </div>
              <h3>{exp.title}</h3>
              <ul>
                <li>{exp.description}</li>
              </ul>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </AnimatedSection>
  );
}
