"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const expertise = [
  { id: "01", title: "Web Architecture", desc: "Мы строим фундамент на Next.js 16. Это не просто сайты, а реактивные системы с мгновенным откликом и безупречной SEO-логикой." },
  { id: "02", title: "Prototyping", desc: "Стираем грань между цифрой и реальностью. Промышленная 3D-печать титаном и полимерами для тех, кто создает физические продукты." },
  { id: "03", title: "AI Integration", desc: "Внедряем интеллект там, где раньше был ручной труд. Автоматизируем сложные процессы через кастомные нейросетевые модели." }
];

export default function AboutPage() {
  return (
    <main style={{ 
      paddingTop: '160px', 
      paddingBottom: '100px', 
      paddingLeft: '8%', 
      paddingRight: '8%', 
      backgroundColor: '#ffffff', /* Pure white background */
      color: '#000000', /* High contrast default text */
      position: 'relative',
      minHeight: '100vh'
    }}>
      
      {/* 🔥 DELETED: Background neon radial-gradient blur */}

      {/* 1. Flat, Brutalist Heading */}
      <section style={{ maxWidth: '1100px', marginBottom: '140px', position: 'relative', zIndex: 1 }}>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }} /* Snappier entrance */
          style={{ 
            fontSize: 'clamp(3.5rem, 8vw, 6rem)', /* Tightened the max size slightly */
            fontWeight: 700, 
            letterSpacing: '-0.02em', 
            lineHeight: 1.05, 
            margin: 0,
            color: '#000000'
          }}
        >
          Studio. <br />
          <span style={{ color: '#0066cc' }}> {/* Replaced linear gradient with flat blue accent */}
            Engineering
          </span> <br />
          The Future.
        </motion.h1>
      </section>

      {/* 2. Structured Manifesto */}
      <section style={{ maxWidth: '800px', marginBottom: '160px', position: 'relative', zIndex: 1 }}>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          style={{ 
            borderLeft: '4px solid #0066cc', /* Flat blue border */
            paddingLeft: '32px',
            /* Removed the purple box-shadow completely */
          }}
        >
          <p style={{ fontSize: '2rem', lineHeight: '1.4', fontWeight: 600, color: '#000000', margin: '0 0 32px 0', letterSpacing: '-0.02em' }}>
            Мы отказались от стандартного подхода. В Studio. нет менеджеров, которые не умеют кодить, и дизайнеров, которые не понимают физику материалов. 
          </p>
          <p style={{ fontSize: '1.2rem', lineHeight: '1.6', color: '#666666', margin: 0 }}>
            Наш процесс — это математика, превращенная в опыт. Мы верим в чистый код, холодный металл 3D-печати и логику нейронных связей. Если решение не двигает индустрию вперед, мы его не создаем.
          </p>
        </motion.div>
      </section>

      {/* 3. Expertise Grid (Strict Rectangles) */}
      <section style={{ marginBottom: '160px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
          {expertise.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              whileHover={{ 
                borderColor: '#0066cc', /* Flat border color swap on hover */
                /* Removed y-axis translation, box-shadows, and background changes */
              }}
              style={{ 
                backgroundColor: '#ffffff',
                border: '1px solid #e0e0e0', /* Thin neutral border */
                borderRadius: '0', /* Strict rectangular corners */
                padding: '48px 40px',
                display: 'flex', 
                flexDirection: 'column', 
                gap: '24px',
                transition: 'border-color 0.2s ease' /* Fast, crisp transition */
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <h2 style={{ fontSize: '2rem', fontWeight: 700, margin: 0, color: '#000000', letterSpacing: '-0.02em' }}>
                  {item.title}
                </h2>
                <span style={{ fontSize: '1.2rem', color: '#666666', fontWeight: 600, fontFamily: 'inherit' }}>
                  {item.id}
                </span>
              </div>
              <p style={{ fontSize: '1.1rem', color: '#666666', lineHeight: '1.7', margin: 0 }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. Functional Footer Accent */}
      <section style={{ padding: '80px 0', borderTop: '1px solid #e0e0e0', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '40px' }}>
          <div style={{ maxWidth: '600px' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: 700, margin: '0 0 16px 0', color: '#000000', letterSpacing: '-0.02em' }}>
              Established in <span style={{ color: '#0066cc' }}>2021.</span>
            </h3>
            <p style={{ color: '#666666', fontSize: '1.1rem', lineHeight: '1.6', margin: 0 }}>
              Николаев, Украина. Работаем по всему миру. <br />
              Только сложные задачи. Только безупречный результат.
            </p>
          </div>
          
          <div>
            <Link href="/" style={{ 
              color: '#000000', 
              textDecoration: 'none', 
              fontSize: '1rem', 
              fontWeight: 600, 
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = '#0066cc'}
            onMouseLeave={(e) => e.currentTarget.style.color = '#000000'}
            >
              <span style={{ fontSize: '1.2rem' }}>←</span> Back to Home
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}