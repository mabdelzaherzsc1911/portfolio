// src/pages/Projects.jsx
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";
import { motion } from "framer-motion";

export default function Projects() {
  return (
    <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "60px 20px" }}>
      <h2 style={{ textAlign: "center", fontSize: "36px", marginBottom: "40px" }}>Featured Projects</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
        {projects.map((p,i) => (
          <motion.div key={i} whileHover={{ y:-10, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}>
            <ProjectCard project={p} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}