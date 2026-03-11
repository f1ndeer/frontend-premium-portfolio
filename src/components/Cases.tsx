// src/components/Cases.tsx
"use client";
import { motion } from "framer-motion";
import styles from "./Cases.module.css";

const projects = [
  {
    id: 1,
    title: "Forma3D Platform",
    category: "Full-Stack • E-Commerce",
    span: true,
  },
  {
    id: 2,
    title: "VisionEye Tracker",
    category: "Python • AI",
    span: false,
  },
  {
    id: 3,
    title: "Zelene Svitlo",
    category: "Web Design • UI",
    span: false,
  },
  {
    id: 4,
    title: "Motion Hardware",
    category: "Python • OpenCV",
    span: true,
  }
];

export default function Cases() {
  return (
    <section className={styles.section} id="cases">
      <div className={styles.header}>
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className={styles.title}
        >
          Избранные кейсы.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={styles.subtitle}
        >
          Демонстрация наших технологических решений и эстетического подхода.
        </motion.p>
      </div>

      <div className={styles.bentoGrid}>
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            // Теперь здесь нет onClick! Карточка просто отображается.
            className={`${styles.card} ${project.span ? styles.span2 : ""}`}
          >
            <div className={styles.overlay} />
            <div className={styles.content}>
              <span className={styles.category}>{project.category}</span>
              <h3 className={styles.projectName}>{project.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}