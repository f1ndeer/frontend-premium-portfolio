"use client";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";

const articles: Record<number, any> = {
  1: {
    category: "AI & Tech",
    title: "Будущее интерфейсов: Как нейросети заменяют кнопки",
    date: "12 Марта, 2026",
    content: `Интерфейсы, какими мы их знаем, умирают. На смену жестким сеткам и кнопкам приходят генеративные UI, которые подстраиваются под контекст пользователя в реальном времени. 
      
      Сегодня мы видим только начало: LLM-модели начинают понимать не только команды, но и намерения. В ближайшие два года ваш сайт не будет выглядеть одинаково для всех. Он будет перестраивать свою структуру, предлагая именно те функции, которые нужны вам здесь и сейчас.
      
      Мы в Studio. уже тестируем прототипы, где навигация полностью заменена семантическим поиском и адаптивными виджетами. Это не просто тренд — это новая философия взаимодействия человека и машины.`,
    imageText: "Concept: Generative Interface"
  },
  2: {
    category: "3D Production",
    title: "Промышленная 3D-печать титаном: личный опыт",
    date: "08 Марта, 2026",
    content: `Печать металлом — это уже не фантастика, а суровая инженерная реальность. В этом материале мы разбираем, как аддитивные технологии меняют цикл производства сложных деталей.
      
      Основное преимущество титана — его удельная прочность и коррозийная стойкость. Но работа с ним требует ювелирной точности в подготовке моделей. Мы столкнулись с тем, что стандартные методы оптимизации сетки не подходят для лазерного спекания порошка. 
      
      Результат? Вес детали снижен на 40%, а прочность осталась на уровне кованого изделия. Это открывает невероятные горизонты для кастомного автомобилестроения и аэрокосмических стартапов.`,
    imageText: "Macro: Titanium Sintering"
  },
  3: {
    category: "Design",
    title: "Эстетика Obsidian: Почему темная тема захватила мир",
    date: "01 Марта, 2026",
    content: `Почему нас так тянет к глубоким темным интерфейсам? Это не просто дань моде или экономия заряда на OLED-экранах. Это вопрос фокуса и снижения когнитивной нагрузки.
      
      Темная тема создает эффект 'глубины', позволяя контенту буквально парить над поверхностью. Мы используем палитру 'Obsidian Black' — это не чистый #000, а сложный градиент темно-серых оттенков с едва заметным синим подтоном. 
      
      В премиальном сегменте дизайн должен 'молчать', пока к нему не обратятся. Темная эстетика Studio. — это способ сказать больше, используя меньше визуального шума.`,
    imageText: "Color Theory: Deep Blacks"
  },
  4: {
    category: "Development",
    title: "Next.js 16: Главные фишки для систем",
    date: "24 Февраля, 2026",
    content: `Новая версия фреймворка принесла радикальные изменения в работе с кэшированием и серверными экшенами. 
      
      Мы протестировали стабильность на наших проектах и можем сказать: производительность выросла на 25% 'из коробки'. Но цена этого — более строгий подход к типизации и архитектуре компонентов. 
      
      Особенно впечатляет новая система частичного рендеринга (PPR), которая позволяет мгновенно отдавать статичную часть страницы, пока динамика догружается в фоне. Это именно то, что нужно для премиальных интернет-магазинов с высокой нагрузкой.`,
    imageText: "Performance: Next.js 16 benchmarks"
  },
  5: {
    category: "Development",
    title: "С чего начать путь в IT: Гайд для новичков",
    date: "20 Февраля, 2026",
    content: `Пошаговый план: от выбора языка программирования до первой работы в студии дизайна.
      
      Индустрия меняется, и старые советы больше не работают. Не пытайтесь выучить всё сразу. Выберите один стек, поймите его фундаментальные принципы и сразу начинайте строить реальные проекты.
      
      В этой статье мы разберем минимальный набор навыков, который необходим инженеру в 2026 году, чтобы оставаться востребованным на рынке.`,
    imageText: "Roadmap: Engineer 2026"
  }
};

export default function ArticlePage() {
  const params = useParams();
  const id = Number(params.id);
  const post = articles[id];

  // Fixed the looping logic to account for 5 articles instead of 4
  const nextId = id >= 5 ? 1 : id + 1;
  const nextPost = articles[nextId];

  if (!post) return (
    <div style={{ color: '#000000', textAlign: 'center', paddingTop: '200px', fontSize: '1.5rem', backgroundColor: '#ffffff', minHeight: '100vh', fontWeight: 600 }}>
      Article not found.
    </div>
  );

  return (
    <main style={{ 
      paddingTop: '160px', 
      paddingBottom: '100px', 
      paddingLeft: '8%', 
      paddingRight: '8%', 
      backgroundColor: '#ffffff', /* Pure white */
      minHeight: '100vh',
      position: 'relative'
    }}>
      
      {/* 🔥 DELETED: Background neon radial-gradient blur (overhead light) */}

      <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <Link href="/blog" style={{ 
          color: '#666666', 
          textDecoration: 'none', 
          fontSize: '0.9rem', 
          fontWeight: 600, 
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: '8px', 
          marginBottom: '60px',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          transition: 'color 0.2s ease'
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = '#000000'}
        onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}
        >
          <span style={{ fontSize: '1.2rem' }}>←</span> Back
        </Link>

        <motion.article
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {/* Article Header */}
          <div style={{ marginBottom: '60px', textAlign: 'left' }}>
            <span style={{ 
              color: '#000000', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', 
              letterSpacing: '1px', backgroundColor: '#ffffff', padding: '6px 12px', borderRadius: '0',
              border: '1px solid #000000', display: 'inline-block', marginBottom: '24px'
            }}>
              {post.category}
            </span>
            <h1 style={{ 
              fontSize: 'clamp(2.5rem, 6vw, 4rem)', 
              fontWeight: 700, 
              letterSpacing: '-0.02em', 
              margin: '0 0 24px 0', 
              lineHeight: '1.1',
              color: '#000000'
            }}>
              {post.title}
            </h1>
            <p style={{ color: '#666666', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600 }}>
              {post.date} <span style={{ color: '#0066cc', margin: '0 10px' }}>|</span> READ: 6 MIN
            </p>
          </div>

          {/* Flat Image Placeholder */}
          <div style={{ 
            width: '100%', 
            height: '400px', 
            backgroundColor: '#ffffff', 
            border: '1px solid #e0e0e0', 
            borderRadius: '0', /* Strict rectangle */
            marginBottom: '80px',
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            color: '#666666', 
            fontSize: '1rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            fontWeight: 500
            /* Removed backdropFilter and inset box-shadow */
          }}>
            [ {post.imageText} ]
          </div>

          {/* Article Content */}
          <div style={{ 
            color: '#333333', /* Dark gray for optimal long-form reading contrast */
            fontSize: '1.25rem', 
            lineHeight: '1.8', 
            whiteSpace: 'pre-line',
            fontWeight: 400
          }}>
            {/* Brutalist Drop Cap */}
            <span style={{ 
              float: 'left', fontSize: '4rem', lineHeight: '0.8', paddingTop: '8px', 
              paddingRight: '16px', fontWeight: 700, color: '#000000' 
            }}>
              {post.content.charAt(0)}
            </span>
            {post.content.substring(1)}
          </div>

          {/* "READ NEXT" Navigation */}
          <div style={{ marginTop: '120px', paddingTop: '80px', borderTop: '1px solid #e0e0e0' }}>
            <p style={{ color: '#0066cc', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '24px', fontWeight: 700 }}>
              Next Article
            </p>

            <Link href={`/blog/${nextId}`} style={{ textDecoration: 'none', display: 'block' }}>
              <div 
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                onMouseEnter={(e) => {
                  e.currentTarget.querySelector('h3').style.color = '#0066cc';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.querySelector('h3').style.color = '#000000';
                }}
              >
                <h3 style={{ 
                  color: '#000000', fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 700, margin: 0, 
                  maxWidth: '85%', lineHeight: '1.2', letterSpacing: '-0.02em', transition: 'color 0.2s ease'
                }}>
                  {nextPost.title}
                </h3>
                <span style={{ color: '#0066cc', fontSize: '2.5rem', fontWeight: 400 }}>→</span>
              </div>
            </Link>

            <div style={{ marginTop: '80px', textAlign: 'left' }}>
              <Link href="/blog" style={{ 
                color: '#000000', 
                textDecoration: 'none', 
                fontSize: '1rem', 
                fontWeight: 600,
                padding: '16px 32px',
                border: '1px solid #000000', 
                borderRadius: '0', /* Strict rectangle button */
                transition: 'all 0.2s ease',
                backgroundColor: '#ffffff',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                display: 'inline-block'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#0066cc'; e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.borderColor = '#0066cc'; }}
              onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.color = '#000000'; e.currentTarget.style.borderColor = '#000000'; }}
              >
                View All Articles
              </Link>
            </div>
          </div>

        </motion.article>
      </div>
    </main>
  );
}