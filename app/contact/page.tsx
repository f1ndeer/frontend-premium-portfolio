"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    serviceType: "Общая консультация",
    message: "",
    color: "#ffffff"
  });

  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");

const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Отправка...");

    try {
      // 1. Создаем объект FormData (он умеет переносить файлы)
      const submitData = new FormData();
      submitData.append("name", formData.name);
      submitData.append("contact", formData.contact);
      submitData.append("serviceType", formData.serviceType);
      submitData.append("message", formData.message);
      
      // Добавляем цвет, если это 3D
      if (formData.serviceType === "3D Product Design") {
        submitData.append("color", formData.color);
      }
      
      // Если файл выбран, кладем его в поле 'file'
      if (file) {
        submitData.append("file", file);
      }

      // 2. Отправляем без заголовка Content-Type (браузер сам поставит нужный для файлов)
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        body: submitData
      });

      if (res.ok) {
        setStatus("✅ Заявка успешно отправлена! Мы скоро свяжемся.");
        setFormData({ name: "", contact: "", serviceType: "Общая консультация", message: "", color: "#ffffff" });
        setFile(null);
      } else {
        setStatus("❌ Ошибка сервера. Попробуйте позже.");
      }
    } catch (error) {
      console.error(error);
      setStatus("❌ Ошибка сети. Проверьте, запущен ли бэкенд.");
    }
  };

  return (
    <main style={{ paddingTop: '160px', paddingBottom: '100px', paddingLeft: '8%', paddingRight: '8%', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ width: '100%', maxWidth: '600px' }}
      >
        <Link href="/" style={{ color: '#52525b', textDecoration: 'none', fontSize: '1.1rem', transition: 'color 0.3s', display: 'inline-block', marginBottom: '40px' }}>
          ← Назад
        </Link>

        <h1 style={{ fontSize: '3.5rem', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: '16px' }}>
          Связаться.
        </h1>
        <p style={{ color: '#a1a1aa', fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '40px' }}>
          Оставьте заявку, и мы обсудим, как воплотить вашу идею в реальность.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Имя */}
          <div>
            <label style={{ display: 'block', color: '#a1a1aa', marginBottom: '8px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Ваше имя</label>
            <input 
              required
              type="text" 
              placeholder="Как к вам обращаться?"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={{ width: '100%', boxSizing: 'border-box', padding: '16px 20px', background: '#121214', border: '1px solid #3f3f46', borderRadius: '12px', color: '#fff', fontSize: '1.1rem', outline: 'none', transition: 'border-color 0.3s' }}
              onFocus={(e) => e.target.style.borderColor = '#a1a1aa'}
              onBlur={(e) => e.target.style.borderColor = '#3f3f46'}
            />
          </div>

          {/* Контакт */}
          <div>
            <label style={{ display: 'block', color: '#a1a1aa', marginBottom: '8px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Email или Телефон</label>
            <input 
              required
              type="text" 
              placeholder="example@mail.com"
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              style={{ width: '100%', boxSizing: 'border-box', padding: '16px 20px', background: '#121214', border: '1px solid #3f3f46', borderRadius: '12px', color: '#fff', fontSize: '1.1rem', outline: 'none', transition: 'border-color 0.3s' }}
              onFocus={(e) => e.target.style.borderColor = '#a1a1aa'}
              onBlur={(e) => e.target.style.borderColor = '#3f3f46'}
            />
          </div>

          {/* Интересующая услуга */}
          <div>
            <label style={{ display: 'block', color: '#a1a1aa', marginBottom: '8px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Интересующая услуга</label>
            <select 
              value={formData.serviceType}
              onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
              style={{ width: '100%', boxSizing: 'border-box', padding: '16px 20px', background: '#121214', border: '1px solid #3f3f46', borderRadius: '12px', color: '#fff', fontSize: '1.1rem', outline: 'none', appearance: 'none', cursor: 'pointer', transition: 'border-color 0.3s' }}
              onFocus={(e) => e.target.style.borderColor = '#a1a1aa'}
              onBlur={(e) => e.target.style.borderColor = '#3f3f46'}
            >
              <option value="Общая консультация">Общая консультация</option>
              <option value="Architectural Visual">Архитектурная 3D визуализация</option>
              <option value="3D Product Design">3D-моделирование (Product Design)</option>
              <option value="Web Engine">Разработка сайта (Web Engine)</option>
              <option value="Brand Identity">Брендинг (Brand Identity)</option>
            </select>
          </div>

          {/* УСЛОВНЫЕ ПОЛЯ ДЛЯ 3D-МОДЕЛИРОВАНИЯ */}
          <AnimatePresence>
            {formData.serviceType === "3D Product Design" && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '24px', overflow: 'hidden' }}
              >
                {/* Выбор цвета */}
                <div>
                  <label style={{ display: 'block', color: '#a1a1aa', marginBottom: '8px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Желаемый цвет изделия</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: '#121214', border: '1px solid #3f3f46', borderRadius: '12px', padding: '12px 20px', boxSizing: 'border-box' }}>
                    <input 
                      type="color" 
                      value={formData.color}
                      onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                      style={{ width: '40px', height: '40px', border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}
                    />
                    <span style={{ color: '#fff', fontSize: '1.1rem', textTransform: 'uppercase', fontFamily: 'monospace' }}>
                      {formData.color}
                    </span>
                  </div>
                </div>

                {/* Загрузка файла */}
                <div style={{ position: 'relative' }}>
                  <label style={{ display: 'block', color: '#a1a1aa', marginBottom: '8px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Референс или чертеж (опционально)
                  </label>
                  
                  <motion.div 
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '100%',
                      boxSizing: 'border-box', // ВАЖНО: Решает проблему с обрезанной рамкой
                      height: '160px',
                      background: '#121214',
                      border: '2px dashed #52525b', 
                      borderRadius: '16px',
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'border-color 0.3s ease, background 0.3s ease',
                      padding: '20px',
                      position: 'relative'
                    }}
                    whileHover={{ borderColor: '#a1a1aa', background: '#1a1a1d' }} 
                  >
                    <input 
                      type="file" 
                      onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        opacity: 0,
                        cursor: 'pointer'
                      }}
                    />
                    
                    <div style={{ color: '#a1a1aa', marginBottom: '16px' }}>
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 16L12 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M9 11L12 8 15 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M8 16H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M20 12V18C20 19.1046 19.1046 20 18 20H6C4.89543 20 4 19.1046 4 18V6C4 4.89543 4.89543 4 6 4H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    
                    <p style={{ color: '#fff', fontSize: '1rem', fontWeight: 500, margin: 0 }}>
                      {file ? 'Файл выбран:' : 'Нажмите или перетащите файл'}
                    </p>
                    <p style={{ color: '#a1a1aa', fontSize: '0.85rem', marginTop: '6px', margin: 0 }}>
                      {file ? file.name : '(До 25MB: PDF, JPG, DWG, 3DS)'}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Сообщение */}
          <div>
            <label style={{ display: 'block', color: '#a1a1aa', marginBottom: '8px', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Задача (кратко)</label>
            <textarea 
              required
              rows={4}
              placeholder="Опишите вашу задачу..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              style={{ width: '100%', boxSizing: 'border-box', padding: '16px 20px', background: '#121214', border: '1px solid #3f3f46', borderRadius: '12px', color: '#fff', fontSize: '1.1rem', outline: 'none', resize: 'vertical', transition: 'border-color 0.3s' }}
              onFocus={(e) => e.target.style.borderColor = '#a1a1aa'}
              onBlur={(e) => e.target.style.borderColor = '#3f3f46'}
            />
          </div>

          <motion.button 
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{ width: '100%', boxSizing: 'border-box', padding: '20px 0', marginTop: '10px', background: '#fafafa', color: '#09090b', border: 'none', borderRadius: '12px', fontSize: '1.2rem', fontWeight: 700, cursor: 'pointer' }}
          >
            Отправить заявку
          </motion.button>

          {status && (
            <div style={{ marginTop: '16px', textAlign: 'center', color: status.includes('✅') ? '#4ade80' : '#f87171', fontSize: '1.1rem', fontWeight: 500 }}>
              {status}
            </div>
          )}
        </form>

      </motion.div>
    </main>
  );
}