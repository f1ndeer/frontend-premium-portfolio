"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    // Логика скролла
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    // Логика проверки токена авторизации
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      setIsAuth(!!token);
    };

    checkAuth();

    // Слушатели для обновления статуса авторизации между компонентами и вкладками
    window.addEventListener("auth-success", checkAuth);
    window.addEventListener("storage", checkAuth);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("auth-success", checkAuth);
      window.removeEventListener("storage", checkAuth);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }} /* Ускорено с 0.8s для более резкого и четкого появления */
      className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}
    >
      <div className={styles.container}>
        {/* Убрали inline-стиль textDecoration, теперь этим управляет CSS-модуль */}
        <Link href="/" className={styles.logo}>
          Studio.
        </Link>

        <nav className={styles.nav}>
          <Link href="/#services" className={styles.link}>Услуги</Link>
          <Link href="/cases" className={styles.link}>Проекты</Link>
          <Link href="/shop" className={styles.link}>Магазин</Link>
          <Link href="/blog" className={styles.link}>Статьи</Link>
          <Link href="/testimonials" className={styles.link}>Отзывы</Link>
          <Link href="/contact" className={styles.link}>Контакты</Link>
        </nav>

        <div className={styles.actions}>
          {isAuth ? (
            <Link href="/profile" style={{ textDecoration: 'none' }}>
              <button className={styles.ctaButton}>
                {/* 🔥 УДАЛЕНО: Inline-стили с фиолетовым фоном и рамкой. 
                    Теперь эта кнопка идеально соответствует строгому черно-белому 
                    прямоугольному стилю, заданному в Navbar.module.css 
                */}
                Профиль
              </button>
            </Link>
          ) : (
            <Link href="/login" style={{ textDecoration: 'none' }}>
              <button className={styles.ctaButton}>
                Войти
              </button>
            </Link>
          )}
        </div>
      </div>
    </motion.header>
  );
}