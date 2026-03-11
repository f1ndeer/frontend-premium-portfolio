"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}
    >
      <div className={styles.container}>
        <Link href="/" className={styles.logo} style={{ textDecoration: 'none' }}>
          Studio.
        </Link>

        <nav className={styles.nav}>
          <Link href="/#services" className={styles.link}>Услуги</Link>
          <Link href="/cases" className={styles.link}>Проекты</Link>
          <Link href="/shop" className={styles.link}>Магазин</Link>
          <Link href="/blog" className={styles.link}>Статьи</Link>
          <Link href="/testimonials" className={styles.link}>Отзывы</Link>
        </nav>

        <div className={styles.actions}>
          <Link href="/contact" style={{ textDecoration: 'none' }}>
            <button className={styles.ctaButton}>
              Связаться
            </button>
          </Link>
        </div>
      </div>
    </motion.header>
  );
}