// src/app/testimonials/page.tsx
"use client";
import Testimonials from "@/src/components/Testimonials";
import { motion } from "framer-motion";


export default function TestimonialsPage() {
  return (
    <main style={{ paddingTop: '160px', paddingBottom: '100px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: '60px', textAlign: 'center' }}
        >
          <h1 style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', fontWeight: 800, letterSpacing: '-0.05em', color: '#fff', margin: 0 }}>
            Доверие.
          </h1>
          <p style={{ color: '#a1a1aa', fontSize: '1.25rem', marginTop: '20px', fontWeight: 300 }}>
            Что говорят люди о работе со Studio.
          </p>
        </motion.div>

        {/* Наш основной блок с отзывами */}
        <Testimonials />
      </div>
    </main>
  );
}