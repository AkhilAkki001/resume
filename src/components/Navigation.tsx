"use client";

import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

export default function Navigation() {
  const navLinks = [
    { href: "#summary", icon: "fas fa-user", label: "Summary" },
    { href: "#experience", icon: "fas fa-brain", label: "Experience" },
    { href: "#skills", icon: "fas fa-cogs", label: "Skills" },
    { href: "#projects", icon: "fas fa-project-diagram", label: "Projects" },
  ];

  return (
    <motion.nav
      className="nav"
      initial={{ opacity: 0, x: 80 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{
        duration: 0.8,
        delay: 1.2,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
    >
      {navLinks.map((link, i) => (
        <motion.a
          key={link.href}
          href={link.href}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.4 + i * 0.1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <i className={link.icon} />
          {link.label}
        </motion.a>
      ))}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4 + navLinks.length * 0.1 }}
        style={{ display: "flex", justifyContent: "center", marginTop: "0.25rem" }}
      >
        <ThemeToggle />
      </motion.div>
    </motion.nav>
  );
}
