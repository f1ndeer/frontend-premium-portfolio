"use client";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";

const products = [
  { 
    id: 1, 
    name: "Obsidian Workstation V.1", 
    price: "$2,400",
    description: "Персонально собранная станция для рендеринга и тяжелого кода. Тихий корпус, кастомное водяное охлаждение и идеальный кабель-менеджмент." 
  },
  { 
    id: 2, 
    name: "Neural Core Neuralink-G1", 
    price: "$1,100",
    description: "Внешний модуль для ускорения обучения нейросетей. Подключается по Thunderbolt 4, сокращает время обучения моделей в 3 раза." 
  },
  { 
    id: 3, 
    name: "Cyber-Physical Keyboard", 
    price: "$350",
    description: "Механическая клавиатура из авиационного алюминия. Кастомные свитчи, OLED-дисплей для мониторинга системы и открытый софт." 
  },
  { 
    id: 4, 
    name: "Titanium Case for iPhone 16", 
    price: "$120",
    description: "Чехол, напечатанный на промышленном 3D-принтере из титанового сплава. Вес — 15 грамм, прочность — за гранью возможного." 
  },
  { 
    id: 5, 
    name: "Dev. Environment Preset", 
    price: "$45",
    description: "Полный пак настроек для VS Code, Terminal и системы. Скрипты автоматизации, которые экономят вам 2 часа жизни ежедневно." 
  },
  { 
    id: 6, 
    name: "Architectural 3D Model Pack", 
    price: "$180",
    description: "Набор из 50+ высокодетализированных моделей мебели и света для Unreal Engine 5 и Blender. Ready for production." 
  },
];

export default function ProductDetail() {
  const params = useParams();
  const id = params.id;

  const product = products.find(p => String(p.id) === id);
  
  if (!product) return <div style={{ color: 'var(--text-main)', textAlign: 'center', paddingTop: '200px' }}>Товар не найден</div>;

  const handleOrder = () => {
    window.dispatchEvent(new CustomEvent("open-contact-modal", { 
      detail: { serviceType: product.name } 
    }));
  };

  return (
    <main style={{ paddingTop: '160px', paddingBottom: '100px', paddingLeft: '8%', paddingRight: '8%', background: 'var(--bg-color)' }}>
      {/* Кнопка назад */}
      <Link href="/shop" style={{ 
        color: 'var(--text-muted)', 
        textDecoration: 'none', 
        fontSize: '1.1rem',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        transition: 'color 0.3s'
      }}>
        <span style={{ fontSize: '1.5rem' }}>←</span> Back to Store
      </Link>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }}
        style={{ marginTop: '40px' }}
      >
        {/* Заголовок и цена */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <div style={{ color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', marginBottom: '10px', fontWeight: 600 }}>
              Industrial Grade Gear
            </div>
            <h1 style={{ fontSize: '4.5rem', fontWeight: 800, margin: 0, letterSpacing: '-0.04em', color: 'var(--text-main)' }}>
              {product.name}.
            </h1>
          </div>
          <div style={{ textAlign: 'right', paddingBottom: '10px' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', margin: '0 0 5px 0' }}>Price</p>
            <p style={{ fontSize: '3rem', fontWeight: 700, margin: 0, color: 'var(--text-main)' }}>{product.price}</p>
          </div>
        </div>

        {/* Визуальный блок */}
        <div style={{ 
          width: '100%', 
          height: '450px', 
          background: 'var(--card-bg)', 
          border: '1px solid var(--card-border)',
          borderRadius: '32px', 
          margin: '60px 0',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          overflow: 'hidden',
          backdropFilter: 'blur(10px)'
        }}>
           <span style={{ color: 'var(--text-muted)', fontSize: '1.4rem', fontWeight: 500 }}>
             Product Render Placeholder
           </span>
        </div>
        
        {/* Сетка контента */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '80px', alignItems: 'start' }}>
          
          {/* Описание */}
          <div style={{ flex: '2' }}>
            <h2 style={{ fontSize: '2.2rem', marginBottom: '30px', fontWeight: 600, color: 'var(--text-main)' }}>Инженерный обзор</h2>
            <p style={{ fontSize: '1.3rem', lineHeight: '1.8', color: 'var(--text-muted)', marginBottom: '40px' }}>
              {product.description} Мы используем только премиальные компоненты и передовые методы производства, чтобы гарантировать надежность в любых условиях эксплуатации.
            </p>

            <h3 style={{ fontSize: '1.6rem', marginBottom: '24px', fontWeight: 600, color: 'var(--text-main)' }}>Спецификации:</h3>
            <ul style={{ 
              color: 'var(--text-muted)', 
              fontSize: '1.2rem', 
              lineHeight: '2.5', 
              listStyleType: 'none',
              padding: 0
            }}>
              <li><span style={{ color: 'var(--text-main)', marginRight: '15px' }}>—</span> Гарантия на компоненты: 24 месяца</li>
              <li><span style={{ color: 'var(--text-main)', marginRight: '15px' }}>—</span> Экологическая сертификация материалов</li>
              <li><span style={{ color: 'var(--text-main)', marginRight: '15px' }}>—</span> Полный технический паспорт устройства</li>
            </ul>
          </div>

          {/* Карточка заказа */}
          <div style={{
            background: 'var(--card-bg)',
            border: '1px solid var(--card-border)',
            borderRadius: '28px',
            padding: '40px',
            position: 'sticky',
            top: '120px',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '20px', fontWeight: 600, color: 'var(--text-main)' }}>Заказать проект</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: '1.1rem', lineHeight: '1.6' }}>
              Нажмите кнопку ниже, чтобы открыть форму заказа. Наш менеджер свяжется с вами для уточнения деталей.
            </p>
            
            <motion.button 
              onClick={handleOrder}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                width: '100%',
                padding: '24px 0',
                borderRadius: '16px',
                border: 'none',
                
                color: '#000',
                fontSize: '1.2rem',
                fontWeight: 700,
                cursor: 'pointer',
                backgroundColor: '#ffff',
              }}
            >
              Заказать {product.name}
            </motion.button>
          </div>

        </div>
      </motion.div>
    </main>
  );
}