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
    <main style={{ 
      paddingTop: '160px', 
      paddingBottom: '100px', 
      paddingLeft: '8%', 
      paddingRight: '8%', 
      minHeight: '100vh', 
      backgroundColor: '#ffffff', /* Pure white background */
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* 🔥 DELETED: Background neon radial-gradient blur */}

      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }} /* Snappier animation */
        style={{ marginBottom: '80px', position: 'relative', zIndex: 1 }}
      >
        <span style={{ color: '#666666', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.85rem', fontWeight: 600 }}>
          Featured Work
        </span>
        <h1 style={{ fontSize: 'clamp(3.5rem, 8vw, 5.5rem)', fontWeight: 700, letterSpacing: '-0.02em', color: '#000000', margin: '16px 0 24px 0' }}>
          Projects.
        </h1>
        <p style={{ color: '#666666', fontSize: '1.2rem', maxWidth: '700px', lineHeight: '1.6' }}>
          From concept to deployment. We engineer products that redefine industry standards and drive measurable impact.
        </p>
      </motion.div>

      {/* Projects Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(500px, 1fr))', 
        gap: '40px',
        position: 'relative',
        zIndex: 1
      }}>
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05, duration: 0.3 }} /* Sped up the stagger load */
            style={{ height: '100%' }}
          >
            <Link href={project.link} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
              <motion.div
                whileHover={{ borderColor: '#0066cc' }} /* Flat color swap instead of floating */
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e0e0e0',
                  borderRadius: '0', /* Strict rectangle */
                  padding: '48px',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  transition: 'border-color 0.2s ease', /* Crisp hover transition */
                  boxSizing: 'border-box'
                  /* Removed backdropFilter and box-shadows entirely */
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <span style={{ 
                      color: '#666666', 
                      fontSize: '0.85rem', 
                      fontWeight: 700, 
                      textTransform: 'uppercase', 
                      letterSpacing: '1px',
                    }}>
                      {project.category}
                    </span>
                    <span style={{ color: '#cccccc', fontSize: '1.2rem', fontWeight: 500, fontFamily: 'inherit' }}>
                      0{project.id}
                    </span>
                  </div>
                  
                  <h2 style={{ 
                    fontSize: '2rem', 
                    fontWeight: 700, 
                    color: '#000000', 
                    margin: '0 0 24px 0',
                    lineHeight: '1.2',
                    letterSpacing: '-0.02em'
                  }}>
                    {project.title}
                  </h2>
                  <p style={{ 
                    color: '#666666', 
                    fontSize: '1.1rem', 
                    lineHeight: '1.6',
                    marginBottom: '40px'
                  }}>
                    {project.description}
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  {project.tech.map(t => (
                    <span key={t} style={{ 
                      padding: '8px 16px', 
                      borderRadius: '0', /* Enforcing the rectangular geometry */
                      border: '1px solid #e0e0e0',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      color: '#000000',
                      backgroundColor: '#ffffff' /* Removed translucent black backgrounds */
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