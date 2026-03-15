"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter } from "next/navigation"; 

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", isError: false });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ text: "Processing request...", isError: false });

    const endpoint = isLogin ? "/api/login" : "/api/register";
    const url = `http://localhost:5000${endpoint}`;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage({ text: "Success. Redirecting...", isError: false });
        
        localStorage.setItem("token", data.token);
        window.dispatchEvent(new Event("auth-success"));
        
        setTimeout(() => {
          router.push("/");
        }, 1000);
      } else {
        setMessage({ text: data.error || "Authentication failed.", isError: true });
        setIsLoading(false);
      }
    } catch (err) {
      console.error(err);
      setMessage({ text: "Network error. Please check your connection.", isError: true });
      setIsLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    boxSizing: 'border-box' as const,
    padding: '16px',
    backgroundColor: '#ffffff',
    border: '1px solid #e0e0e0',
    borderRadius: '0', /* Strict rectangle */
    color: '#000000',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s ease',
    fontFamily: 'inherit'
    /* Removed all inset shadows */
  };

  return (
    <main style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      backgroundColor: '#ffffff', /* Pure white */
      padding: '24px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* 🔥 DELETED: Background neon radial-gradient blur */}

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }} /* Snappy load, no bouncy scaling */
        style={{ width: '100%', maxWidth: '440px', position: 'relative', zIndex: 1 }}
      >
        <Link href="/" style={{ 
          color: '#666666', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, 
          display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '32px', 
          transition: 'color 0.2s ease', textTransform: 'uppercase', letterSpacing: '1px' 
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = '#000000'}
        onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}
        >
          <span style={{ fontSize: '1.2rem' }}>←</span> Back to Home
        </Link>

        <div style={{
          backgroundColor: '#ffffff',
          border: '1px solid #e0e0e0',
          borderRadius: '0', /* Strict rectangular box */
          padding: '48px',
          /* Removed backdropFilter and all heavy box-shadows */
        }}>
          
          <div style={{ marginBottom: '40px', textAlign: 'left' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 700, letterSpacing: '-0.02em', margin: '0 0 8px 0', color: '#000000' }}>
              {isLogin ? "Welcome Back." : "Create Account."}
            </h1>
            <p style={{ color: '#666666', fontSize: '1rem', margin: 0 }}>
              {isLogin ? "Enter your credentials to access the system." : "Register to gain access to all tools."}
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            <AnimatePresence mode="sync">
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ overflow: 'hidden' }}
                >
                  <label style={{ display: 'block', color: '#000000', marginBottom: '8px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>Full Name</label>
                  <input 
                    required={!isLogin}
                    type="text" 
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={inputStyle}
                    onFocus={(e) => e.target.style.borderColor = '#0066cc'}
                    onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label style={{ display: 'block', color: '#000000', marginBottom: '8px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>Email</label>
              <input 
                required
                type="email" 
                placeholder="name@domain.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={inputStyle}
                onFocus={(e) => e.target.style.borderColor = '#0066cc'}
                onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
              />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <label style={{ color: '#000000', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>Password</label>
                {isLogin && (
                  <Link href="#" style={{ color: '#666666', fontSize: '0.85rem', textDecoration: 'underline', fontWeight: 600 }}>Forgot?</Link>
                )}
              </div>
              <input 
                required
                type="password" 
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                style={inputStyle}
                onFocus={(e) => e.target.style.borderColor = '#0066cc'}
                onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
              />
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              style={{ 
                width: '100%', padding: '16px 0', marginTop: '8px', 
                backgroundColor: '#000000', color: '#ffffff', 
                border: '1px solid #000000', borderRadius: '0', fontSize: '1rem', fontWeight: 600, 
                textTransform: 'uppercase', letterSpacing: '1px', cursor: isLoading ? 'wait' : 'pointer',
                transition: 'all 0.2s ease',
                opacity: isLoading ? 0.7 : 1
              }}
              onMouseEnter={(e) => {
                if(!isLoading) {
                  e.currentTarget.style.backgroundColor = '#0066cc';
                  e.currentTarget.style.borderColor = '#0066cc';
                }
              }}
              onMouseLeave={(e) => {
                if(!isLoading) {
                  e.currentTarget.style.backgroundColor = '#000000';
                  e.currentTarget.style.borderColor = '#000000';
                }
              }}
            >
              {isLoading ? "Processing..." : (isLogin ? "Sign In" : "Register")}
            </button>
            
            {message.text && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                style={{ 
                  marginTop: '8px', textAlign: 'left', fontSize: '0.9rem', fontWeight: 600,
                  padding: '16px', border: `1px solid ${message.isError ? '#cc0000' : '#0066cc'}`,
                  color: message.isError ? '#cc0000' : '#0066cc',
                  backgroundColor: '#ffffff' /* Flat background, removed translucent tints */
                }}
              >
                {message.text}
              </motion.div>
            )}

          </form>

          <div style={{ marginTop: '32px', textAlign: 'left' }}>
            <p style={{ color: '#666666', fontSize: '0.9rem', margin: 0 }}>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setMessage({ text: "", isError: false });
                }}
                style={{ 
                  background: 'none', border: 'none', color: '#000000', 
                  fontWeight: 700, cursor: 'pointer', padding: 0, textDecoration: 'underline', textUnderlineOffset: '4px'
                }}
              >
                {isLogin ? "Create one" : "Sign in"}
              </button>
            </p>
          </div>

        </div>
      </motion.div>
    </main>
  );
}