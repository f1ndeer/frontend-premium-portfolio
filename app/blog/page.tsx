"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

// Note: Kept the mock content intact, but updated UI wrappers
const posts = [
  { id: 1, level: "pro", category: "AI & Tech", date: "12 Марта, 2026", title: "Будущее интерфейсов: Как нейросети заменяют кнопки", excerpt: "Разбираемся, почему в 2026 году классический UI уступает место генеративным интерфейсам и как это меняет веб-разработку.", readTime: "5 мин" },
  { id: 2, level: "pro", category: "3D Production", date: "8 Марта, 2026", title: "Промышленная 3D-печать титаном: личный опыт", excerpt: "От чертежа до готового изделия. Рассказываем о сложностях работы с металлом и почему это будущее кастомного железа.", readTime: "8 мин" },
  { id: 3, level: "newbie", category: "Design", date: "1 Марта, 2026", title: "Эстетика Obsidian: Почему темная тема захватила мир", excerpt: "Психология восприятия глубоких темных оттенков в премиальных продуктах и как создать 'дорогой' черный цвет в CSS.", readTime: "4 мин" },
  { id: 4, level: "pro", category: "Development", date: "24 Февраля, 2026", title: "Next.js 16: Главные фишки для высоконагруженных систем", excerpt: "Наш опыт миграции крупных проектов и обзор новых возможностей серверных компонентов.", readTime: "6 мин" },
  { id: 5, level: "newbie", category: "Development", date: "20 Февраля, 2026", title: "С чего начать путь в IT: Гайд для новичков", excerpt: "Пошаговый план: от выбора языка программирования до первой работы в студии дизайна.", readTime: "10 мин" }
];

export default function BlogPage() {
  const [filter, setFilter] = useState("all");

  const filteredPosts = posts.filter(post => 
    filter === "all" ? true : post.level === filter
  );

  return (
    <main style={{ 
      paddingTop: '160px', 
      paddingBottom: '100px', 
      paddingLeft: '8%', 
      paddingRight: '8%',
      backgroundColor: '#ffffff', /* Pure white */
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* 🔥 DELETED: Background neon radial-gradient blur */}

      {/* Blog Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }} /* Snappier entrance */
        style={{ marginBottom: '60px', position: 'relative', zIndex: 1 }}
      >
        <span style={{ color: '#666666', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem', fontWeight: 600 }}>
          Knowledge Base
        </span>
        <h1 style={{ fontSize: 'clamp(3.5rem, 8vw, 5rem)', fontWeight: 700, letterSpacing: '-0.02em', margin: '16px 0', color: '#000000' }}>
          Inside <span style={{ color: '#0066cc' }}>Studio.</span>
        </h1>
        <p style={{ color: '#666666', fontSize: '1.2rem', maxWidth: '650px', marginBottom: '40px', lineHeight: '1.6' }}>
          Our thoughts on design, AI, and the future of technology. We share our experience in building complex products.
        </p>

        {/* Utilitarian Filters */}
        <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid #e0e0e0', paddingBottom: '16px' }}>
          {["all", "newbie", "pro"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              style={{
                background: 'none',
                border: 'none',
                color: filter === type ? '#000000' : '#666666',
                fontSize: '0.95rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                cursor: 'pointer',
                padding: '0 0 16px 0',
                position: 'relative',
                transition: 'color 0.2s ease'
              }}
            >
              {type === "all" ? "All Posts" : type === "newbie" ? "Beginner" : "Pro / Expert"}
              
              {/* Flat active indicator */}
              {filter === type && (
                <motion.div 
                  layoutId="blogActiveTab"
                  style={{ 
                    position: 'absolute', 
                    bottom: '-1px', 
                    left: 0, 
                    right: 0, 
                    height: '2px', 
                    backgroundColor: '#0066cc' /* Flat blue accent, no box-shadow glow */
                  }} 
                />
              )}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Article Grid */}
      <motion.div 
        layout
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(450px, 1fr))', 
          gap: '40px', /* Standardized grid gap */
          position: 'relative',
          zIndex: 1
        }}
      >
        <AnimatePresence mode="popLayout">
          {filteredPosts.map((post) => (
            <motion.article
              key={post.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }} /* Snappy layout shifts */
              style={{ 
                border: '1px solid #e0e0e0', /* Fully enclosed rectangular card */
                backgroundColor: '#ffffff',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                position: 'relative',
                transition: 'border-color 0.2s ease',
                boxSizing: 'border-box'
              }}
              whileHover={{ borderColor: '#0066cc' }} /* Instant border color swap */
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ 
                  color: '#000000', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', 
                  letterSpacing: '1px', backgroundColor: '#ffffff', padding: '6px 12px', borderRadius: '0',
                  border: '1px solid #000000' /* High contrast flat tag */
                }}>
                  {post.category}
                </span>
                <span style={{ color: '#666666', fontSize: '0.85rem', fontWeight: 500 }}>
                  {post.date} / {post.readTime}
                </span>
              </div>

              <Link href={`/blog/${post.id}`} style={{ textDecoration: 'none' }}>
                <motion.h2 
                  style={{ 
                    fontSize: '2rem', fontWeight: 700, color: '#000000', margin: 0, 
                    lineHeight: '1.2', cursor: 'pointer', transition: 'color 0.2s ease', letterSpacing: '-0.02em'
                  }}
                  whileHover={{ color: '#0066cc' }}
                >
                  {post.title}
                </motion.h2>
              </Link>

              <p style={{ color: '#666666', fontSize: '1.1rem', lineHeight: '1.6', margin: 0 }}>
                {post.excerpt}
              </p>

              <Link href={`/blog/${post.id}`} style={{ 
                color: '#000000', textDecoration: 'none', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '8px',
                marginTop: 'auto', alignSelf: 'flex-start', transition: 'color 0.2s ease', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '1px'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#0066cc'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#000000'}
              >
                Read Article <span style={{ fontSize: '1.2rem' }}>→</span>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}