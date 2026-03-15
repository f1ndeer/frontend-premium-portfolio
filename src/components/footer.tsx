"use client";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      
      {/* Строгая сетка навигации */}
      <div className={styles.grid}>
        <div className={styles.column}>
          <span className={styles.title}>Навигация</span>
          <Link href="/#services" className={styles.link}>Услуги</Link>
          <Link href="/cases" className={styles.link}>Проекты</Link>
          <Link href="/shop" className={styles.link}>Магазин</Link>
          <Link href="/blog" className={styles.link}>База знаний</Link>
        </div>

        <div className={styles.column}>
          <span className={styles.title}>Услуги</span>
          <Link href="/contact" className={styles.link}>3D-печать</Link>
          <Link href="/contact" className={styles.link}>Web-разработка</Link>
          <Link href="/contact" className={styles.link}>AI Интеграция</Link>
          <Link href="/contact" className={styles.link}>Архитектура</Link>
        </div>

        <div className={styles.column}>
          <span className={styles.title}>Соцсети</span>
          <a href="#" className={styles.link} target="_blank" rel="noreferrer">Telegram</a>
          <a href="#" className={styles.link} target="_blank" rel="noreferrer">GitHub</a>
          <a href="#" className={styles.link} target="_blank" rel="noreferrer">Behance</a>
          <a href="#" className={styles.link} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>

        <div className={styles.column}>
          <span className={styles.title}>Офис</span>
          <span className={styles.link} style={{ cursor: 'default' }}>Николаев, Украина</span>
          <a href="mailto:hello@studio.com" className={styles.link}>hello@studio.com</a>
        </div>
      </div>

      {/* Гигантская типографика для вау-эффекта */}
      <div className={styles.massiveTextContainer}>
        <h2 className={styles.massiveText}>Studio.</h2>
      </div>

      {/* Утилитарная полоса внизу */}
      <div className={styles.bottom}>
        <span>&copy; {new Date().getFullYear()} Studio Engineering.</span>
        <span>All systems operational.</span>
      </div>

    </footer>
  );
}