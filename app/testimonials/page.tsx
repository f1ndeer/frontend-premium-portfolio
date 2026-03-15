// src/app/testimonials/page.tsx
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Testimonials from "@/src/components/Testimonials";

export default function TestimonialsPage() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", role: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState({ text: "", isError: false, show: false });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatus({ text: "Отправка данных...", isError: false, show: true });

    // 🔥 ИСПРАВЛЕНИЕ: Достаем токен авторизации из памяти браузера
    const token = localStorage.getItem("token");

    try {
      // Отправляем данные на бэкенд ВМЕСТЕ С ТОКЕНОМ
      const res = await fetch("http://localhost:5000/api/reviews", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          // 🔥 ИСПРАВЛЕНИЕ: Если токен есть, прикрепляем его к запросу
          ...(token && { "Authorization": `Bearer ${token}` }) 
        },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        setStatus({ text: "Спасибо. Ваш отзыв успешно отправлен на модерацию.", isError: false, show: true });
        setFormData({ name: "", role: "", message: "" });
        setTimeout(() => setIsFormOpen(false), 2000); // Закрываем форму после успеха
      } else {
        setStatus({ text: "Ошибка сервера. Пожалуйста, попробуйте позже.", isError: true, show: true });
      }
    } catch (error) {
      setStatus({ text: "Ошибка сети. Проверьте подключение к интернету.", isError: true, show: true });
    } finally {
      setIsLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    boxSizing: 'border-box' as const,
    padding: '16px',
    backgroundColor: '#ffffff',
    border: '1px solid #e0e0e0',
    borderRadius: '0', /* Строгий прямоугольник */
    color: '#000000',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s ease',
    fontFamily: 'inherit'
  };

  return (
    <main style={{ 
      paddingTop: '160px', 
      paddingBottom: '100px', 
      backgroundColor: '#ffffff', /* Чистый белый фон */
      minHeight: '100vh' 
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Шапка страницы */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          style={{ marginBottom: '80px', textAlign: 'center' }}
        >
          <span style={{ color: '#666666', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.85rem', fontWeight: 600 }}>
            Истории успеха
          </span>
          <h1 style={{ fontSize: 'clamp(3.5rem, 8vw, 5.5rem)', fontWeight: 700, letterSpacing: '-0.02em', color: '#000000', margin: '16px 0' }}>
            Доверие.
          </h1>
          <p style={{ color: '#666666', fontSize: '1.2rem', lineHeight: '1.6', fontWeight: 400, maxWidth: '600px', margin: '0 auto 40px auto' }}>
            Мы не просто пишем код и создаем 3D-модели. Мы строим партнерства. Вот что говорят лидеры индустрии о работе со Studio.
          </p>

          {/* Кнопка открытия формы */}
          <button 
            onClick={() => setIsFormOpen(!isFormOpen)}
            style={{
              backgroundColor: isFormOpen ? '#ffffff' : '#000000',
              color: isFormOpen ? '#000000' : '#ffffff',
              border: '1px solid #000000',
              padding: '16px 32px',
              fontSize: '1rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '1px',
              cursor: 'pointer',
              borderRadius: '0',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              if (!isFormOpen) {
                e.currentTarget.style.backgroundColor = '#0066cc';
                e.currentTarget.style.borderColor = '#0066cc';
              }
            }}
            onMouseLeave={(e) => {
              if (!isFormOpen) {
                e.currentTarget.style.backgroundColor = '#000000';
                e.currentTarget.style.borderColor = '#000000';
              }
            }}
          >
            {isFormOpen ? "✕ Отмена" : "Оставить отзыв"}
          </button>
        </motion.div>

        {/* Выезжающая форма отзыва */}
        <AnimatePresence>
          {isFormOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              style={{ overflow: 'hidden', maxWidth: '600px', margin: '0 auto 80px auto' }}
            >
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '40px', border: '1px solid #e0e0e0', backgroundColor: '#ffffff' }}>
                
                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0 0 16px 0', color: '#000000', letterSpacing: '-0.02em' }}>
                  Написать отзыв
                </h3>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: '#000000', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Имя и Фамилия</label>
                  <input 
                    required type="text" placeholder="Иван Иванов"
                    value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
                    style={inputStyle}
                    onFocus={(e) => e.target.style.borderColor = '#0066cc'}
                    onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: '#000000', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Компания / Должность</label>
                  <input 
                    required type="text" placeholder="CEO в TechCorp"
                    value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}
                    style={inputStyle}
                    onFocus={(e) => e.target.style.borderColor = '#0066cc'}
                    onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.85rem', color: '#000000', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px' }}>Ваш отзыв</label>
                  <textarea 
                    required rows={4} placeholder="Расскажите о вашем опыте работы с нами..."
                    value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}
                    style={{ ...inputStyle, resize: 'vertical' }}
                    onFocus={(e) => e.target.style.borderColor = '#0066cc'}
                    onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                  />
                </div>

                <button 
                  type="submit"
                  disabled={isLoading}
                  style={{ 
                    width: '100%', padding: '16px', marginTop: '8px', 
                    backgroundColor: '#000000', color: '#ffffff', border: '1px solid #000000', 
                    borderRadius: '0', fontSize: '1rem', fontWeight: 600, 
                    textTransform: 'uppercase', letterSpacing: '1px', cursor: isLoading ? 'wait' : 'pointer',
                    transition: 'all 0.2s ease', opacity: isLoading ? 0.7 : 1
                  }}
                  onMouseEnter={(e) => {
                    if (!isLoading) {
                      e.currentTarget.style.backgroundColor = '#0066cc';
                      e.currentTarget.style.borderColor = '#0066cc';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isLoading) {
                      e.currentTarget.style.backgroundColor = '#000000';
                      e.currentTarget.style.borderColor = '#000000';
                    }
                  }}
                >
                  {isLoading ? "Отправка..." : "Отправить отзыв"}
                </button>

                {status.show && (
                  <div style={{ 
                    marginTop: '8px', textAlign: 'left', fontSize: '0.9rem', fontWeight: 600,
                    padding: '16px', border: `1px solid ${status.isError ? '#cc0000' : '#0066cc'}`,
                    color: status.isError ? '#cc0000' : '#0066cc',
                    backgroundColor: '#ffffff'
                  }}>
                    {status.text}
                  </div>
                )}
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <Testimonials />
        
      </div>
    </main>
  );
}