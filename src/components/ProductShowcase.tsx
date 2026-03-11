// src/components/ProductShowcase.tsx
"use client";
import { motion } from "framer-motion";
import styles from "./ProductShowcase.module.css";

const products = [
  {
    id: 1,
    title: "3D-печать деталей.",
    subtitle: "От прототипа до серийного производства. Высокоточная печать из инженерных пластиков (PETG, ABS, нейлон) по вашим моделям.",
    price: "от 500 ₴",
    buttonText: "Заказать печать",
    imagePlaceholder: "< Рендер 3D детали >" 
  },
  {
    id: 2,
    title: "Премиальный Web.",
    subtitle: "Разработка современных платформ, интернет-магазинов и корпоративных сайтов с Headless архитектурой и безупречным дизайном.",
    price: "от $800",
    buttonText: "Обсудить проект",
    imagePlaceholder: "< Мокап сайта на MacBook >"
  },
  {
    id: 3,
    title: "AI & Computer Vision.",
    subtitle: "Интеграция нейросетей, распознавание объектов через веб-камеру и автоматизация бизнес-процессов на Python.",
    price: "Индивидуально",
    buttonText: "Узнать больше",
    imagePlaceholder: "< Демо работы MediaPipe >"
  }
];

export default function ProductShowcase() {
  return (
    <section className={styles.section} id="services">
      {products.map((product, index) => {
        const isEven = index % 2 !== 0; 
        
        return (
          <div key={product.id} className={styles.row}>
            {/* Текстовый блок */}
            <motion.div 
              initial={{ opacity: 0, x: isEven ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={styles.textBlock}
            >
              <h2 className={styles.title}>{product.title}</h2>
              <p className={styles.subtitle}>{product.subtitle}</p>
              <div className={styles.price}>{product.price}</div>
              
              {/* ОБНОВЛЕННАЯ КНОПКА: Теперь она вызывает модалку */}
              <button 
                className={styles.button}
                onClick={() => {
                  window.dispatchEvent(new CustomEvent("open-contact-modal", { 
                    detail: { serviceType: product.title } 
                  }));
                }}
              >
                {product.buttonText}
              </button>
            </motion.div>

            {/* Блок изображения */}
            <motion.div 
              initial={{ opacity: 0, x: isEven ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={styles.imageBlock}
            >
              <span className={styles.placeholderText}>{product.imagePlaceholder}</span>
            </motion.div>
          </div>
        );
      })}
    </section>
  );
}