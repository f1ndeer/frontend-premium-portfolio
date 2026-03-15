"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<{name: string, email: string} | null>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<"orders" | "reviews">("orders");
  
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ show: boolean; msg: string } | null>(null);

  const showSystemToast = (msg: string) => {
    setToast({ show: true, msg });
    setTimeout(() => setToast(null), 3000);
  };

  const fetchData = async () => {
    const token = localStorage.getItem("token");
    if (!token) { router.push("/login"); return; }

    try {
      const userRes = await fetch("http://localhost:5000/api/me", {
        headers: { "Authorization": `Bearer ${token}` }
      });

      if (userRes.ok) {
        const userData = await userRes.json();
        setUser(userData);

        const ordersRes = await fetch("http://localhost:5000/api/orders/my", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        if (ordersRes.ok) setOrders(await ordersRes.json());

        const reviewsRes = await fetch("http://localhost:5000/api/reviews/my", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        if (reviewsRes.ok) setReviews(await reviewsRes.json());

      } else {
        handleLogout();
      }
    } catch (err) {
      console.error("Ошибка сети:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, [router]);

  const deleteOrder = async (orderId: string) => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        setOrders(orders.filter(o => o._id !== orderId));
        showSystemToast("Заказ успешно удален.");
      }
    } catch (err) { showSystemToast("Ошибка при удалении заказа."); }
  };

  const clearAllOrders = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`http://localhost:5000/api/orders/my/clear`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        setOrders([]);
        showSystemToast("История заказов очищена.");
      }
    } catch (err) { showSystemToast("Ошибка при очистке истории."); }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  if (loading) return <div style={{ backgroundColor: '#ffffff', minHeight: '100vh' }}></div>;
  if (!user) return null;

  // Логика для динамического отображения скидки
  const hasOrders = orders.length > 0;
  const hasReviews = reviews.length > 0;

  return (
    <main style={{ minHeight: '100vh', paddingTop: '140px', paddingBottom: '100px', backgroundColor: '#ffffff', color: '#000000', paddingLeft: '8%', paddingRight: '8%', position: 'relative' }}>
      
      {/* Системные уведомления (Toast) */}
      <AnimatePresence>
        {toast?.show && (
          <motion.div 
            initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }} transition={{ duration: 0.2 }}
            style={{
              position: 'fixed', bottom: '40px', right: '40px', zIndex: 1000,
              backgroundColor: '#000000', border: 'none', borderRadius: '0',
              padding: '16px 24px', color: '#ffffff',
              display: 'flex', alignItems: 'center', gap: '12px'
            }}
          >
            <div style={{ width: '8px', height: '8px', backgroundColor: '#0066cc', borderRadius: '0' }} />
            <span style={{ fontSize: '0.9rem', fontWeight: 600, letterSpacing: '0.5px' }}>
              {toast.msg}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} style={{ position: 'relative', zIndex: 1, maxWidth: '1400px', margin: '0 auto' }}>
        
        <header style={{ marginBottom: '60px' }}>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 700, letterSpacing: '-0.02em', margin: 0 }}>
            Профиль.
          </h1>
          <p style={{ color: '#666666', marginTop: '16px', fontSize: '1.1rem' }}>
            Управление аккаунтом, история заказов и ваши отзывы.
          </p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '48px', alignItems: 'start' }}>
          
          {/* ЛЕВАЯ КОЛОНКА */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            
            <section style={{ backgroundColor: '#ffffff', border: '1px solid #e0e0e0', borderRadius: '0', padding: '40px' }}>
              <p style={{ color: '#666666', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px', fontWeight: 600 }}>Пользователь</p>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 700, margin: '0 0 8px 0' }}>{user.name}</h2>
              <p style={{ color: '#666666', margin: '0 0 40px 0' }}>{user.email}</p>
              
              <button 
                onClick={handleLogout} 
                style={{ 
                  width: '100%', padding: '16px', borderRadius: '0', border: '1px solid #000000', 
                  backgroundColor: '#ffffff', color: '#000000', fontWeight: 600, cursor: 'pointer',
                  transition: 'all 0.2s ease', textTransform: 'uppercase', letterSpacing: '1px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#000000';
                  e.currentTarget.style.color = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#ffffff';
                  e.currentTarget.style.color = '#000000';
                }}
              >
                Выйти
              </button>
            </section>

            {/* ПАНЕЛЬ ДОСТИЖЕНИЙ */}
            <section style={{ backgroundColor: '#f9f9f9', border: '1px solid #e0e0e0', borderRadius: '0', padding: '32px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, margin: '0 0 24px 0', textTransform: 'uppercase', letterSpacing: '1px' }}>Достижения</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ 
                  display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', 
                  backgroundColor: '#ffffff', border: `1px solid ${hasReviews ? '#0066cc' : '#e0e0e0'}`,
                  opacity: hasReviews ? 1 : 0.5,
                  transition: 'all 0.3s ease'
                }}>
                  <div style={{ 
                    width: '40px', height: '40px', backgroundColor: hasReviews ? '#000000' : '#f0f0f0', 
                    display: 'flex', justifyContent: 'center', alignItems: 'center', color: hasReviews ? '#ffffff' : '#999999',
                    fontSize: '1.2rem', fontWeight: 700, flexShrink: 0
                  }}>
                    ★
                  </div>
                  <div>
                    <h4 style={{ margin: '0 0 4px 0', fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      Первый голос 
                      {/* Лейбл скидки: синий если можно юзать, серый/зачеркнутый если уже был заказ */}
                      {(!hasOrders || (hasReviews && hasOrders)) && (
                        <span style={{ 
                          color: hasOrders ? '#999999' : (hasReviews ? '#ffffff' : '#0066cc'), 
                          backgroundColor: hasOrders ? 'transparent' : (hasReviews ? '#0066cc' : 'transparent'), 
                          padding: '2px 6px', fontSize: '0.7rem', 
                          border: `1px solid ${hasOrders ? '#999999' : '#0066cc'}`,
                          textDecoration: hasOrders ? 'line-through' : 'none'
                        }}>
                          -10%
                        </span>
                      )}
                    </h4>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: '#666666', lineHeight: '1.4' }}>
                      {hasReviews && !hasOrders && "Вы поделились опытом. Скидка 10% активна для вашего первого заказа!"}
                      {hasReviews && hasOrders && "Ачивка получена. Скидка применяется только к первому заказу."}
                      {!hasReviews && !hasOrders && "Оставьте свой первый отзыв, чтобы разблокировать скидку 10% на первый заказ."}
                      {!hasReviews && hasOrders && "Оставьте свой первый отзыв, чтобы получить эту ачивку (без скидки)."}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* ПРАВАЯ КОЛОНКА */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <section style={{ backgroundColor: '#ffffff', border: '1px solid #e0e0e0', borderRadius: '0', padding: '40px' }}>
              
              {/* ФИЛЬТРЫ / ТАБЫ */}
              <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid #e0e0e0', paddingBottom: '16px', marginBottom: '40px' }}>
                <button
                  onClick={() => setActiveTab("orders")}
                  style={{
                    background: 'none', border: 'none', padding: '0 0 16px 0', cursor: 'pointer', position: 'relative',
                    color: activeTab === "orders" ? '#000000' : '#666666',
                    fontSize: '1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', transition: 'color 0.2s ease'
                  }}
                >
                  История заказов
                  {activeTab === "orders" && (
                    <motion.div layoutId="profileActiveTab" style={{ position: 'absolute', bottom: '-1px', left: 0, right: 0, height: '2px', backgroundColor: '#0066cc' }} />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab("reviews")}
                  style={{
                    background: 'none', border: 'none', padding: '0 0 16px 0', cursor: 'pointer', position: 'relative',
                    color: activeTab === "reviews" ? '#000000' : '#666666',
                    fontSize: '1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', transition: 'color 0.2s ease'
                  }}
                >
                  Мои отзывы
                  {activeTab === "reviews" && (
                    <motion.div layoutId="profileActiveTab" style={{ position: 'absolute', bottom: '-1px', left: 0, right: 0, height: '2px', backgroundColor: '#0066cc' }} />
                  )}
                </button>
              </div>

              {/* КОНТЕНТ ЗАКАЗОВ */}
              {activeTab === "orders" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>Недавние заказы</h3>
                    {hasOrders && (
                      <button onClick={clearAllOrders} style={{ background: 'none', border: 'none', color: '#000000', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'underline', cursor: 'pointer' }}>
                        Очистить историю
                      </button>
                    )}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <AnimatePresence>
                      {hasOrders ? orders.map((order) => (
                        <motion.div 
                          key={order._id}
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                          style={{ padding: '24px', backgroundColor: '#ffffff', border: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                        >
                          <div>
                            <span style={{ fontSize: '0.85rem', color: '#666666', fontWeight: 500 }}>
                              {new Date(order.createdAt).toLocaleDateString("ru-RU")}
                            </span>
                            <h4 style={{ margin: '8px 0 0 0', fontSize: '1.1rem', fontWeight: 600, color: '#000000' }}>
                              {order.details.split('.')[0]}
                            </h4>
                          </div>
                          <button onClick={() => deleteOrder(order._id)} style={{ background: 'none', border: 'none', color: '#666666', fontSize: '1.5rem', cursor: 'pointer' }}>
                            ×
                          </button>
                        </motion.div>
                      )) : (
                        <div style={{ textAlign: 'left', padding: '24px 0', color: '#666666', fontSize: '1rem' }}>У вас пока нет заказов.</div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}

              {/* КОНТЕНТ ОТЗЫВОВ */}
              {activeTab === "reviews" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0 }}>Оставленные отзывы</h3>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {hasReviews ? reviews.map((review, index) => (
                      <div key={index} style={{ padding: '32px', backgroundColor: '#f9f9f9', border: '1px solid #e0e0e0' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                          <span style={{ fontSize: '0.85rem', color: '#000000', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
                            {review.role}
                          </span>
                          <span style={{ fontSize: '0.85rem', color: '#666666' }}>
                            {new Date(review.createdAt || Date.now()).toLocaleDateString("ru-RU")}
                          </span>
                        </div>
                        <p style={{ margin: 0, fontSize: '1.1rem', lineHeight: '1.6', color: '#333333', fontStyle: 'italic' }}>
                          "{review.message}"
                        </p>
                      </div>
                    )) : (
                      <div style={{ textAlign: 'left', padding: '24px 0', color: '#666666', fontSize: '1rem', lineHeight: '1.6' }}>
                        У вас пока нет отзывов. Перейдите на страницу <a href="/testimonials" style={{ color: '#0066cc', textDecoration: 'none', fontWeight: 600 }}>Отзывы</a>, чтобы поделиться своим мнением{hasOrders ? '.' : ' и получить скидку 10%.'}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

            </section>
          </div>

        </div>
      </motion.div>
    </main>
  );
}