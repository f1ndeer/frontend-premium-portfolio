"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const products = [
  { 
    id: 1, 
    level: "pro",
    name: "Obsidian Workstation V.1", 
    price: "$2,400",
    description: "Персонально собранная станция для рендеринга и тяжелого кода. Тихий корпус, кастомное водяное охлаждение и идеальный кабель-менеджмент." 
  },
  { 
    id: 2, 
    level: "pro",
    name: "Neural Core Neuralink-G1", 
    price: "$1,100",
    description: "Внешний модуль для ускорения обучения нейросетей. Подключается по Thunderbolt 4, сокращает время обучения моделей в 3 раза." 
  },
  { 
    id: 3, 
    level: "pro",
    name: "Cyber-Physical Keyboard", 
    price: "$350",
    description: "Механическая клавиатура из авиационного алюминия. Кастомные свитчи, OLED-дисплей для мониторинга системы и открытый софт." 
  },
  { 
    id: 4, 
    level: "newbie",
    name: "Titanium Case for iPhone 16", 
    price: "$120",
    description: "Чехол, напечатанный на промышленном 3D-принтере из титанового сплава. Вес — 15 грамм, прочность — за гранью возможного." 
  },
  { 
    id: 5, 
    level: "newbie",
    name: "Dev. Environment Preset", 
    price: "$45",
    description: "Полный пак настроек для VS Code, Terminal и системы. Скрипты автоматизации, которые экономят вам 2 часа жизни ежедневно." 
  },
  { 
    id: 6, 
    level: "pro",
    name: "Architectural 3D Model Pack", 
    price: "$180",
    description: "Набор из 50+ высокодетализированных моделей мебели и света для Unreal Engine 5 и Blender. Ready for production." 
  },
];

export default function ShopPage() {
  const [filter, setFilter] = useState("all");

  const filteredProducts = products.filter(item => 
    filter === "all" ? true : item.level === filter
  );

  return (
    <main style={{ paddingTop: '160px', paddingBottom: '100px', paddingLeft: '8%', paddingRight: '8%' }}>
      
      {/* Шапка магазина */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ marginBottom: '60px' }}
      >
        <h1 style={{ fontSize: '4rem', fontWeight: 800, letterSpacing: '-0.05em', marginBottom: '16px' }}>
          Store.
        </h1>
        <p style={{ color: '#a1a1aa', fontSize: '1.4rem', maxWidth: '600px', marginBottom: '40px' }}>
          Эксклюзивные инструменты, железо и цифровые активы для инженеров будущего.
        </p>

        {/* ФИЛЬТРЫ (Та же логика, что в блоге) */}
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
              {type === "all" ? "Весь инвентарь" : type === "newbie" ? "Для новичков" : "PRO Gear"}
              
              {filter === type && (
                <motion.div 
                  layoutId="shopActiveTab"
                  style={{ position: 'absolute', bottom: '-18px', left: 0, right: 0, height: '2px', background: '#fff' }} 
                />
              )}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Сетка товаров с поддержкой layout-анимаций */}
      <motion.div 
        layout
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', 
          gap: '40px' 
        }}
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((item, index) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              style={{ display: 'flex', height: '100%' }}
            >
              <Link href={`/shop/${item.id}`} style={{ textDecoration: 'none', display: 'flex', width: '100%' }}>
                <motion.div
                  style={{
                    flex: 1,
                    width: '100%',
                    background: 'linear-gradient(145deg, #18181b 0%, #09090b 100%)',
                    border: '1px solid #27272a',
                    borderRadius: '24px',
                    padding: '50px 40px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  whileHover={{ 
                    y: -10, 
                    borderColor: '#52525b',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.5)' 
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <span style={{ color: '#52525b', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
                          {item.level === 'pro' ? 'Expertise' : 'Starter'}
                        </span>
                        <h3 style={{ fontSize: '1.8rem', fontWeight: 600, color: '#fafafa', margin: 0 }}>
                          {item.name}
                        </h3>
                      </div>
                      <span style={{ color: '#fafafa', fontSize: '1.2rem', fontWeight: 700 }}>
                        {item.price}
                      </span>
                    </div>
                    <p style={{ color: '#a1a1aa', fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '40px' }}>
                      {item.description}
                    </p>
                  </div>
                  
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    color: '#fff', 
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase'
                  }}>
                    <span>Подробнее</span>
                    <span style={{ marginLeft: '10px', fontSize: '1.2rem' }}>→</span>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}