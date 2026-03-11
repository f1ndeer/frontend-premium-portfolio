"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ContactModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [serviceType, setServiceType] = useState("");
  
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    message: ""
  });
  
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");

  // Слушаем событие открытия модалки
  useEffect(() => {
    const handleOpen = (e: unknown) => {
      setServiceType(e.detail?.serviceType || "Общая консультация");
      setIsOpen(true);
    };

    window.addEventListener("open-contact-modal", handleOpen);
    return () => window.removeEventListener("open-contact-modal", handleOpen);
  }, []);

  const closeModal = () => {
    setIsOpen(false);
    setTimeout(() => {
      setStatus("");
      setFormData({ name: "", contact: "", message: "" });
      setFile(null);
    }, 300); // Очищаем после закрытия
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Отправка...");

    try {
      // Упаковываем данные для отправки с файлом
      const submitData = new FormData();
      submitData.append("name", formData.name);
      submitData.append("contact", formData.contact);
      submitData.append("serviceType", serviceType);
      submitData.append("message", formData.message);
      
      if (file) {
        submitData.append("file", file);
      }

      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        body: submitData // Отправляем как FormData
      });

      if (res.ok) {
        setStatus("✅ Заявка отправлена!");
        setTimeout(closeModal, 2000); // Закрываем через 2 секунды
      } else {
        setStatus("❌ Ошибка сервера");
      }
    } catch (error) {
      console.error(error);
      setStatus("❌ Ошибка сети");
    }
  };

  if (!isOpen) return null;

  // Проверяем, нужна ли загрузка файла
  const needsFileUpload = serviceType.includes("3D");

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      background: 'rgba(0, 0, 0, 0.7)', backdropFilter: 'blur(8px)',
      display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 9999, padding: '20px'
    }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        style={{
          background: '#121214', border: '1px solid #27272a', borderRadius: '24px',
          width: '100%', maxWidth: '500px', padding: '40px', position: 'relative',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
        }}
      >
        {/* Кнопка закрытия (крестик) */}
        <button 
          onClick={closeModal}
          style={{ position: 'absolute', top: '24px', right: '24px', background: 'none', border: 'none', color: '#a1a1aa', cursor: 'pointer', fontSize: '1.2rem' }}
        >
          ✕
        </button>

        {/* Заголовок */}
        <h2 style={{ fontSize: '2rem', fontWeight: 700, margin: '0 0 16px 0', color: '#fff' }}>
          Оформить заказ
        </h2>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '32px' }}>
          <span style={{ color: '#a1a1aa', fontSize: '0.9rem' }}>Выбрано:</span>
          <span style={{ background: '#27272a', padding: '6px 12px', borderRadius: '8px', fontSize: '0.9rem', color: '#fff', fontWeight: 500 }}>
            {serviceType}
          </span>
        </div>

        {/* Форма */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <input 
            required type="text" placeholder="Как вас зовут?"
            value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
            style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid #3f3f46', color: '#fff', padding: '12px 0', fontSize: '1rem', outline: 'none' }}
          />

          <input 
            required type="text" placeholder="Telegram или Email"
            value={formData.contact} onChange={(e) => setFormData({...formData, contact: e.target.value})}
            style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid #3f3f46', color: '#fff', padding: '12px 0', fontSize: '1rem', outline: 'none' }}
          />

          {/* ПОЛЕ ФАЙЛА - ПОЯВЛЯЕТСЯ ТОЛЬКО ДЛЯ 3D */}
          <AnimatePresence>
            {needsFileUpload && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                style={{ overflow: 'hidden' }}
              >
                <div style={{ 
                  position: 'relative', width: '100%', boxSizing: 'border-box', height: '120px', 
                  background: 'rgba(255,255,255,0.02)', border: '1px dashed #52525b', borderRadius: '12px', 
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' 
                }}>
                  <input 
                    type="file" onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                  />
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ color: '#a1a1aa', marginBottom: '8px' }}>
                    <path d="M12 16L12 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M9 11L12 8 15 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M8 16H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <p style={{ color: '#fff', fontSize: '0.9rem', margin: 0 }}>{file ? 'Файл готов:' : 'Прикрепить 3D-модель'}</p>
                  <p style={{ color: '#a1a1aa', fontSize: '0.75rem', margin: '4px 0 0 0' }}>{file ? file.name : '(STL, OBJ, STEP, до 25MB)'}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <textarea 
            required rows={3} placeholder="Опишите вашу задачу..."
            value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}
            style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid #3f3f46', color: '#fff', padding: '12px 0', fontSize: '1rem', outline: 'none', resize: 'vertical' }}
          />

          <motion.button 
            type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            style={{ width: '100%', background: '#fff', color: '#000', border: 'none', borderRadius: '40px', padding: '16px', fontSize: '1.1rem', fontWeight: 600, cursor: 'pointer', marginTop: '10px' }}
          >
            Отправить запрос
          </motion.button>

          {status && (
            <div style={{ textAlign: 'center', color: status.includes('✅') ? '#4ade80' : '#f87171', fontSize: '0.9rem', marginTop: '-10px' }}>
              {status}
            </div>
          )}
        </form>
      </motion.div>
    </div>
  );
}