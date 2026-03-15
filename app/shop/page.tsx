"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { projects } from "@/src/data/projects";

export default function ShopPage() {
  const [filter, setFilter] = useState("all");

  const filteredProducts = projects.filter(item => 
    filter === "all" ? true : item.category === filter
  );

  return (
    <main style={{ 
      paddingTop: '160px', 
      paddingBottom: '100px', 
      paddingLeft: '8%', 
      paddingRight: '8%',
      backgroundColor: '#ffffff', /* Pure white */
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* 🔥 DELETED: Background glow and radial gradients */}

      {/* Shop Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }} /* Snappier animation */
        style={{ marginBottom: '60px', position: 'relative', zIndex: 1 }}
      >
        <span style={{ color: '#666666', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', fontWeight: 600 }}>
          Premium Arsenal
        </span>
        <h1 style={{ fontSize: 'clamp(3.5rem, 8vw, 5.5rem)', fontWeight: 700, letterSpacing: '-0.02em', color: '#000000', margin: '16px 0' }}>
          Store.
        </h1>
        <p style={{ color: '#666666', fontSize: '1.4rem', maxWidth: '600px', marginBottom: '40px', lineHeight: '1.6' }}>
          Эксклюзивные инструменты, железо и цифровые активы для инженеров будущего.
        </p>

        {/* Filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', borderBottom: '1px solid #e0e0e0', paddingBottom: '16px' }}>
          {["all", "Web Development", "3D Production", "Architecture"].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              style={{
                background: 'none',
                border: 'none',
                color: filter === type ? '#000000' : '#666666',
                fontSize: '1rem',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                cursor: 'pointer',
                padding: '0 0 16px 0',
                position: 'relative',
                transition: 'color 0.2s ease'
              }}
            >
              {type === "all" ? "Весь инвентарь" : type}
              
              {filter === type && (
                <motion.div 
                  layoutId="shopActiveTab"
                  style={{ 
                    position: 'absolute', 
                    bottom: '-1px', 
                    left: 0, 
                    right: 0, 
                    height: '2px', 
                    backgroundColor: '#0066cc', /* Flat blue accent */
                    /* Removed neon box-shadow */
                  }} 
                />
              )}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Product Grid */}
      <motion.div 
        layout
        style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', 
          gap: '40px',
          position: 'relative', 
          zIndex: 1
        }}
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }} /* Snappy layout changes, removed the floaty scaling */
              style={{ display: 'flex', height: '100%' }}
            >
              <Link href={`/shop/${item.id}`} style={{ textDecoration: 'none', display: 'flex', width: '100%' }}>
                <motion.div
                  style={{
                    flex: 1,
                    width: '100%',
                    backgroundColor: '#ffffff',
                    border: '1px solid #e0e0e0',
                    borderRadius: 0, /* Strict rectangle */
                    padding: '40px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    position: 'relative',
                    overflow: 'hidden',
                    /* Removed backdrop-filter */
                  }}
                  whileHover={{ 
                    borderColor: '#0066cc', /* Just a crisp border color change */
                    /* Removed y-axis translation and purple box-shadows */
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingRight: '20px' }}>
                        <span style={{ color: '#666666', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
                          {item.category}
                        </span>
                        <h3 style={{ fontSize: '1.8rem', fontWeight: 700, color: '#000000', margin: 0, lineHeight: '1.2' }}>
                          {item.title}
                        </h3>
                      </div>
                      <span style={{ color: '#000000', fontSize: '1.4rem', fontWeight: 700 }}>
                        {item.price}
                      </span>
                    </div>
                    <p style={{ color: '#666666', fontSize: '1rem', lineHeight: '1.6', marginBottom: '40px' }}>
                      {item.description}
                    </p>
                  </div>
                  
                  <div style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    color: '#0066cc', /* Flat blue accent */
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    letterSpacing: '0.02em',
                    textTransform: 'uppercase',
                    marginTop: 'auto'
                  }}>
                    <span>Спецификация</span>
                    <span style={{ marginLeft: '8px', fontSize: '1.2rem' }}>→</span>
                  </div>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </main>
  );
}