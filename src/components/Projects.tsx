"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { StaggerContainer, StaggerItem } from "./AnimatedSection";

const projects = [
  {
    title: "Design Studio",
    description:
      "A modern web application showcasing interior design projects, built with a focus on elegant visuals and user experience. Features a responsive layout and engaging design elements to highlight creative spaces.",
    url: "https://interiorstudio-gules.vercel.app/",
    image: "/design-studio.png",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    tags: ["Next.js", "Contentful CMS"],
  },
  {
    title: "Griddit",
    description:
      "A dynamic web platform for browsing and sharing content in a grid-based format. Designed for visual discovery, it allows users to explore various subreddits and hot posts efficiently.",
    url: "https://griddit.vercel.app/",
    image: "/griddit.png",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    tags: ["Next.js", "Reddit API"],
  },
];

export default function Projects() {
  return (
    <AnimatedSection id="projects" className="container">
      <div className="section-header">
        <motion.div
          className="section-tag"
          initial={{ opacity: 0, scale: 0.8, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Portfolio
        </motion.div>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          Projects
        </motion.h2>
      </div>

      <StaggerContainer className="card-grid">
        {projects.map((project) => (
          <StaggerItem key={project.title}>
            <motion.a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card"
              whileHover={{ y: -10, scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <div className="project-card-image-wrapper">
                {project.image ? (
                  <div
                    className="project-card-image"
                    style={{
                      width: "100%",
                      height: 220,
                      backgroundImage: `url(${project.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: 220,
                      background: project.gradient,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "3rem",
                      fontWeight: 800,
                      color: "rgba(255,255,255,0.3)",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {project.title.charAt(0)}
                  </div>
                )}
              </div>
              <div className="project-card-content">
                <div className="project-tags">
                  {project.tags?.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <span className="project-link">
                  View Project <i className="fas fa-external-link-alt" />
                </span>
              </div>
            </motion.a>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </AnimatedSection>
  );
}
