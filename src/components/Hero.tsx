"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import styles from "./Hero.module.css";

export default function Hero() {
  // 1. Массив фраз на русском
  const words = [
    "Pro. За гранью возможного.", 
    "Цифровое совершенство.", 
    "Премиальная архитектура.", 
    "UI/UX нового поколения."
  ];
  
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);

  // 2. Логика эффекта печатной машинки
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const i = loopNum % words.length;
    const fullText = words[i];

    if (isDeleting) {
      // Удаление текста (быстрее)
      timer = setTimeout(() => {
        setText(fullText.substring(0, text.length - 1));
        if (text === "") {
          setIsDeleting(false);
          setLoopNum(loopNum + 1);
        }
      }, 50);
    } else {
      // Печать текста
      timer = setTimeout(() => {
        setText(fullText.substring(0, text.length + 1));
        if (text === fullText) {
          // Пауза перед тем, как начать удалять
          setTimeout(() => setIsDeleting(true), 2500);
        }
      }, 100);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum]);

  return (
    <section className={styles.hero}>
      <div className={styles.glow} />

      <div className={styles.content}>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className={styles.title}
        >
          {/* Текст + мигающий курсор */}
          {text}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
            style={{ color: '#a1a1aa', fontWeight: 300, marginLeft: '4px' }}
          >
            |
          </motion.span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={styles.subtitle}
        >
          Создаем цифровые реальности. Премиальная full-stack архитектура, UI/UX дизайн и ИИ-решения, спроектированные для будущего.
        </motion.p>

        {/* 3. Кнопка ведет на /start, анимации увеличения убраны для строгого стиля */}
        <Link href="/start" style={{ textDecoration: 'none' }}>
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className={styles.button}
          >
           Узнать о нас
          </motion.button>
        </Link>
      </div>
    </section>
  );
}