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
  }
};

export default function ArticlePage() {
  const params = useParams();
  const id = Number(params.id);
  const post = articles[id];

  // Логика для следующей статьи (зацикливание)
  const nextId = id >= 4 ? 1 : id + 1;
  const nextPost = articles[nextId];

  if (!post) return <div style={{ color: '#fff', textAlign: 'center', paddingTop: '200px' }}>Статья не найдена</div>;

  return (
    <main style={{ paddingTop: '160px', paddingBottom: '100px', paddingLeft: '8%', paddingRight: '8%', maxWidth: '1200px', margin: '0 auto' }}>
      
      <Link href="/blog" style={{ color: '#52525b', textDecoration: 'none', fontSize: '1.1rem', transition: 'color 0.3s' }}>
        ← Назад в блог
      </Link>

      <motion.article
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ marginTop: '40px' }}
      >
        <div style={{ marginBottom: '60px' }}>
          <span style={{ 
            color: '#fff', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', 
            letterSpacing: '2px', background: '#27272a', padding: '6px 16px', borderRadius: '6px' 
          }}>
            {post.category}
          </span>
          <h1 style={{ fontSize: '4.5rem', fontWeight: 800, letterSpacing: '-0.04em', margin: '32px 0 16px 0', lineHeight: '1.1' }}>
            {post.title}
          </h1>
          <p style={{ color: '#52525b', fontSize: '1.1rem' }}>{post.date} — Чтение на 6 минут</p>
        </div>

        <div style={{ 
          width: '100%', height: '500px', background: 'linear-gradient(145deg, #18181b 0%, #09090b 100%)', 
          border: '1px solid #27272a', borderRadius: '32px', marginBottom: '60px',
          display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#3f3f46', fontSize: '1.2rem'
        }}>
          [{post.imageText}]
        </div>

        <div style={{ 
          maxWidth: '800px', margin: '0 auto', color: '#a1a1aa', fontSize: '1.3rem', 
          lineHeight: '1.8', whiteSpace: 'pre-line' 
        }}>
          {post.content}
          
          {/* НОВАЯ НАВИГАЦИЯ ВМЕСТО ССЫЛКИ "СВЯЗАТЬСЯ" */}
          <div style={{ marginTop: '100px', paddingTop: '60px', borderTop: '1px solid #27272a' }}>
            <p style={{ color: '#52525b', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '30px' }}>
              Читать далее
            </p>

            <Link href={`/blog/${nextId}`} style={{ textDecoration: 'none' }}>
              <motion.div 
                whileHover={{ x: 10 }}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
              >
                <h3 style={{ color: '#fff', fontSize: '2.5rem', fontWeight: 700, margin: 0, maxWidth: '80%', lineHeight: '1.2' }}>
                  {nextPost.title}
                </h3>
                <span style={{ color: '#fff', fontSize: '2.5rem' }}>→</span>
              </motion.div>
            </Link>

            <div style={{ marginTop: '80px', textAlign: 'center' }}>
              <Link href="/blog" style={{ 
                color: '#52525b', textDecoration: 'none', fontSize: '1rem', padding: '12px 24px',
                border: '1px solid #27272a', borderRadius: '30px', transition: 'all 0.3s'
              }}>
                Все статьи
              </Link>
            </div>
          </div>
        </div>
      </motion.article>
    </main>
  );
}