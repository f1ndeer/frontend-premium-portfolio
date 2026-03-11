"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const posts = [
  {
    id: 1,
    level: "pro",
    category: "AI & Tech",
    date: "12 Марта, 2026",
    title: "Будущее интерфейсов: Как нейросети заменяют кнопки",
    excerpt: "Разбираемся, почему в 2026 году классический UI уступает место генеративным интерфейсам и как это меняет веб-разработку.",
    readTime: "5 мин"
  },
  {
    id: 2,
    level: "pro",
    category: "3D Production",
    date: "8 Марта, 2026",
    title: "Промышленная 3D-печать титаном: личный опыт",
    excerpt: "От чертежа до готового изделия. Рассказываем о сложностях работы с металлом и почему это будущее кастомного железа.",
    readTime: "8 мин"
  },
  {
    id: 3,
    level: "newbie",
    category: "Design",
    date: "1 Марта, 2026",
    title: "Эстетика Obsidian: Почему темная тема захватила мир",
    excerpt: "Психология восприятия глубоких темных оттенков в премиальных продуктах и как создать 'дорогой' черный цвет в CSS.",
    readTime: "4 мин"
  },
  {
    id: 4,
    level: "pro",
    category: "Development",
    date: "24 Февраля, 2026",
    title: "Next.js 16: Главные фишки для высоконагруженных систем",
    excerpt: "Наш опыт миграции крупных проектов и обзор новых возможностей серверных компонентов.",
    readTime: "6 мин"
  },
  {
    id: 5,
    level: "newbie",
    category: "Development",
    date: "20 Февраля, 2026",
    title: "С чего начать путь в IT: Гайд для новичков",
    excerpt: "Пошаговый план: от выбора языка программирования до первой работы в студии дизайна.",
    readTime: "10 мин"
  }
];

export default function BlogPage() {
  const [filter, setFilter] = useState("all");

  const filteredPosts = posts.filter(post => 
    filter === "all" ? true : post.level === filter
  );

  return (
    <main style={{ paddingTop: '160px', paddingBottom: '100px', paddingLeft: '8%', paddingRight: '8%' }}>
      
      {/* Шапка блога */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ marginBottom: '60px' }}
      >
        <h1 style={{ fontSize: '4rem', fontWeight: 800, letterSpacing: '-0.05em', marginBottom: '16px' }}>
          Inside <span style={{ color: '#52525b' }}>Studio.</span>
        </h1>
        <p style={{ color: '#a1a1aa', fontSize: '1.4rem', maxWidth: '600px', marginBottom: '40px' }}>
          Наши мысли о дизайне, AI и будущем технологий. Мы делимся опытом создания сложных продуктов.
        </p>

        {/* СТИЛЬНЫЕ ФИЛЬТРЫ (Табы) */}
        <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid #27272a', paddingBottom: '16px' }}>
          {["all", "newbie", "pro"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              style={{
                background: 'none',
                border: 'none',
                color: filter === type ? '#fff' : '#52525b',
                fontSize: '1rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                cursor: 'pointer',
                padding: 0,
                position: 'relative',
                transition: 'color 0.3s'
              }}
            >
              {type === "all" ? "Все статьи" : type === "newbie" ? "Новичкам" : "PRO / Экспертам"}
              
              {/* Активная полоска под табом */}
              {filter === type && (
                <motion.div 
                  layoutId="activeTab"
                  style={{ position: 'absolute', bottom: '-18px', left: 0, right: 0, height: '2px', background: '#fff' }} 
                />
              )}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Сетка статей (дизайн сохранен!) */}
      <motion.div 
        layout
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(500px, 1fr))', 
          gap: '60px' 
        }}
      >
        <AnimatePresence mode="popLayout">
          {filteredPosts.map((post, index) => (
            <motion.article
              key={post.id}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              style={{ 
                borderBottom: '1px solid #27272a', 
                paddingBottom: '40px',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ 
                  color: '#fff', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', 
                  letterSpacing: '2px', background: '#27272a', padding: '4px 12px', borderRadius: '4px'
                }}>
                  {post.category}
                </span>
                <span style={{ color: '#52525b', fontSize: '0.9rem' }}>
                  {post.date} — {post.readTime}
                </span>
              </div>

              <Link href={`/blog/${post.id}`} style={{ textDecoration: 'none' }}>
                <motion.h2 
                  whileHover={{ color: '#a1a1aa' }}
                  style={{ 
                    fontSize: '2.2rem', fontWeight: 700, color: '#fff', margin: 0, 
                    lineHeight: '1.2', cursor: 'pointer', transition: 'color 0.2s'
                  }}
                >
                  {post.title}
                </motion.h2>
              </Link>

              <p style={{ color: '#a1a1aa', fontSize: '1.1rem', lineHeight: '1.6', margin: 0, maxWidth: '90%' }}>
                {post.excerpt}
              </p>

              <Link href={`/blog/${post.id}`} style={{ 
                color: '#fff', textDecoration: 'none', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '8px'
              }}>
                Читать статью <span style={{ fontSize: '1.2rem' }}>→</span>
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}