"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";

const skills = [
  {
    category: "Automation",
    tools: "n8n Workflows, Agent Suites (Hermes/OpenClaw)",
  },
  {
    category: "AI/ML",
    tools: "Flux, Z-Image-Turbo, WAN, LTX-2.3; Image/Video Generation",
  },
  {
    category: "Deployment",
    tools: "Modal Serverless GPUs, Web App Integration",
  },
  {
    category: "Full-Stack",
    tools: "React, Next.js, Convex, Stripe, RESTful APIs",
  },
  {
    category: "Dev Tools",
    tools: "Claude AI, Cursor, Git, Debugging",
  },
];

export default function Skills() {
  return (
    <AnimatedSection id="skills" className="container">
      <div className="section-header">
        <motion.div
          className="section-tag"
          initial={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Tech Stack
        </motion.div>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Skills
        </motion.h2>
      </div>

      <motion.div
        className="skills-table-wrapper"
        initial={{ opacity: 0, y: 40, scale: 0.97, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <table className="skills-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Tools & Technologies</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((skill, index) => (
              <motion.tr
                key={skill.category}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: 0.3 + index * 0.1,
                }}
              >
                <td>{skill.category}</td>
                <td>{skill.tools}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </AnimatedSection>
  );
}
