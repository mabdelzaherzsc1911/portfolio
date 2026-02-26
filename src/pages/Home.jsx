import { motion } from "framer-motion";

export default function Home() {
  return (
    <section style={{ textAlign: "center", padding: "100px 20px", background: "linear-gradient(135deg,#4f46e5,#6366f1)", color: "white" }}>
      <motion.h1
        initial={{ opacity:0, y:-50 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration: 0.8 }}
        style={{ fontSize: "56px", fontWeight: 700, marginBottom: "20px" }}
      >
        Mariam Abdelzaher
      </motion.h1>
      <motion.p
        initial={{ opacity:0, y:20 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{ fontSize: "22px", marginBottom: "32px" }}
      >
        Front-End Developer | React & UI/UX Enthusiast
      </motion.p>
      <motion.a
        href="/projects"
        className="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        View My Work
      </motion.a>
    </section>
  );
}