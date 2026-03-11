// src/components/Testimonials.tsx
"use client";
import { motion } from "framer-motion";
import styles from "./Testimonials.module.css";

const reviews = [
  {
    id: 1,
    text: "Заказывали сложную партию деталей для прототипа. Точность 3D-печати идеальная, сроки соблюдены день в день. Рекомендую.",
    author: "Александр В.",
    role: "Инженер-конструктор"
  },
  {
    id: 2,
    text: "Сайт для нашего сервиса получился просто космос. Очень премиальный дизайн, клиенты постоянно спрашивают, кто нам его делал.",
    author: "Михаил",
    role: "Владелец бизнеса"
  },
  {
    id: 3,
    text: "Нужно было написать скрипт на Python для обработки данных с камер. Задача выполнена быстро и без костылей. Отличная архитектура.",
    author: "Елена С.",
    role: "Product Manager"
  }
];

export default function Testimonials() {
  return (
    <section className={styles.section} id="testimonials">
      <motion.h2 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className={styles.title}
      >
        Они уже доверились.
      </motion.h2>
      
      <motion.p 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={styles.subtitle}
      >
        Наши клиенты всегда правы. И вот что они говорят о результате.
      </motion.p>

      <div className={styles.grid}>
        {reviews.map((review, index) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className={styles.card}
          >
            <p className={styles.quote}>{review.text}</p>
            <div className={styles.authorBox}>
              <span className={styles.authorName}>{review.author}</span>
              <span className={styles.authorRole}>{review.role}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}