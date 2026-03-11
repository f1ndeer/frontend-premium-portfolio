"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const projects = [
  {
    id: 1,
    category: "Web Development",
    title: "E-commerce Platform V.2",
    description: "Разработка высоконагруженного маркетплейса с кастомной системой фильтрации и мгновенным чекаутом.",
    tech: ["Next.js", "PostgreSQL", "Framer Motion"],
    link: "/cases/1"
  },
  {
    id: 2,
    category: "3D Production",
    title: "Aerospace Component Prototyping",
    description: "Серия высокоточных прототипов для аэрокосмического стартапа. Использование титанового сплава и SLS-печати.",
    tech: ["3D Printing", "CAD Design", "Titanium"],
    link: "/cases/2"
  },
  {
    id: 3,
    category: "AI Integration",
    title: "Neural Image Recognition",
    description: "Система распознавания дефектов на производстве в реальном времени с точностью 99.8%.",
    tech: ["Python", "TensorFlow", "OpenCV"],
    link: "/cases/3"
  },
  {
    id: 4,
    category: "Architecture",
    title: "Residential Complex Visualization",
    description: "Полная фотореалистичная визуализация жилого квартала для презентации инвесторам.",
    tech: ["Unreal Engine 5", "Blender", "Ray Tracing"],
    link: "/cases/4"
  }
];

export default function CasesPage() {
  return (
    <main style={{ paddingTop: '160px', paddingBottom: '100px', paddingLeft: '8%', paddingRight: '8%', minHeight: '100vh', background: 'var(--bg-color)' }}>
      
      {/* Заголовок страницы */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ marginBottom: '80px' }}
      >
        <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', fontWeight: 800, letterSpacing: '-0.05em', color: 'var(--text-main)', marginBottom: '24px' }}>
          Проекты.
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.4rem', maxWidth: '700px', lineHeight: '1.6' }}>
          От идеи до реализации. Мы создаем продукты, которые меняют правила игры в индустрии дизайна и технологий.
        </p>
      </motion.div>

      {/* Сетка проектов */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(550px, 1fr))', 
        gap: '60px' 
      }}>
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
          >
            <Link href={project.link} style={{ textDecoration: 'none' }}>
              <motion.div
                whileHover={{ y: -10 }}
                style={{
                  background: 'var(--card-bg)',
                  border: '1px solid var(--card-border)',
                  borderRadius: '40px',
                  padding: '60px 50px',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  backdropFilter: 'blur(10px)',
                  transition: 'border-color 0.3s ease'
                }}
              >
                <div>
                  <span style={{ 
                    color: 'var(--text-main)', 
                    fontSize: '0.8rem', 
                    fontWeight: 700, 
                    textTransform: 'uppercase', 
                    letterSpacing: '3px',
                    opacity: 0.5
                  }}>
                    {project.category}
                  </span>
                  <h2 style={{ 
                    fontSize: '2.8rem', 
                    fontWeight: 700, 
                    color: 'var(--text-main)', 
                    margin: '20px 0',
                    lineHeight: '1.1'
                  }}>
                    {project.title}
                  </h2>
                  <p style={{ 
                    color: 'var(--text-muted)', 
                    fontSize: '1.2rem', 
                    lineHeight: '1.7',
                    marginBottom: '40px'
                  }}>
                    {project.description}
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  {project.tech.map(t => (
                    <span key={t} style={{ 
                      padding: '8px 16px', 
                      borderRadius: '30px', 
                      border: '1px solid var(--card-border)',
                      fontSize: '0.85rem',
                      color: 'var(--text-main)',
                      background: 'rgba(255,255,255,0.03)'
                    }}>
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </div>
    </main>
  );
}