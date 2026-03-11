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
      background: 'var(--bg-color)',
      color: 'var(--text-main)'
    }}>
      
      {/* 1. Эпичный заголовок */}
      <section style={{ maxWidth: '1100px', marginBottom: '160px' }}>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ fontSize: 'clamp(3.5rem, 10vw, 8rem)', fontWeight: 800, letterSpacing: '-0.06em', lineHeight: 0.9, margin: 0 }}
        >
          Studio. <br />
          <span style={{ opacity: 0.3 }}>Engineering</span> <br />
          The Future.
        </motion.h1>
      </section>

      {/* 2. Линейный манифест (вместо тупых колонок) */}
      <section style={{ maxWidth: '800px', marginBottom: '160px' }}>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ fontSize: '2rem', lineHeight: '1.4', fontWeight: 500, color: 'var(--text-main)' }}
        >
          Мы отказались от стандартного подхода. В Studio. нет менеджеров, которые не умеют кодить, и дизайнеров, которые не понимают физику материалов. 
        </motion.p>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{ fontSize: '1.5rem', lineHeight: '1.6', color: 'var(--text-muted)', marginTop: '40px' }}
        >
          Наш процесс — это математика, превращенная в опыт. Мы верим в чистый код, холодный металл 3D-печати и логику нейронных связей. Если решение не двигает индустрию вперед, мы его не создаем.
        </motion.p>
      </section>

      {/* 3. Вертикальный список экспертизы (Storyline) */}
      <section style={{ marginBottom: '160px' }}>
        <div style={{ height: '1px', background: 'var(--card-border)', width: '100%', marginBottom: '60px' }} />
        
        {expertise.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '24px', 
              marginBottom: '100px',
              maxWidth: '900px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 700, fontFamily: 'monospace' }}>
                {item.id}
              </span>
              <h2 style={{ fontSize: '3rem', fontWeight: 700, margin: 0 }}>{item.title}</h2>
            </div>
            <p style={{ fontSize: '1.4rem', color: 'var(--text-muted)', lineHeight: '1.6', margin: 0, paddingLeft: '45px' }}>
              {item.desc}
            </p>
          </motion.div>
        ))}
      </section>

      {/* 4. Финальный акцент (Без кнопок, просто статус) */}
      <section style={{ padding: '100px 0', borderTop: '1px solid var(--card-border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '40px' }}>
          <div style={{ maxWidth: '600px' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '20px' }}>Established in 2021.</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
              Николаев, Украина. Работаем по всему миру. <br />
              Только сложные задачи. Только безупречный результат.
            </p>
          </div>
          
          <Link href="/" style={{ color: 'var(--text-main)', textDecoration: 'none', fontSize: '1.2rem', fontWeight: 600, borderBottom: '2px solid var(--text-main)' }}>
            Back to Home
          </Link>
        </div>
      </section>

    </main>
  );
}