"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    serviceType: "General Consultation",
    message: "",
    color: "#0066cc" // Changed default to your new flat blue accent
  });

  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState({ text: "", isError: false, show: false });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ text: "Sending request...", isError: false, show: true });

    try {
      const submitData = new FormData();
      submitData.append("name", formData.name);
      submitData.append("contact", formData.contact);
      submitData.append("serviceType", formData.serviceType);
      submitData.append("message", formData.message);
      
      if (formData.serviceType === "3D Product Design") {
        submitData.append("color", formData.color);
      }
      
      if (file) {
        submitData.append("file", file);
      }

      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        body: submitData
      });

      if (res.ok) {
        setStatus({ text: "Request submitted successfully. We will contact you shortly.", isError: false, show: true });
        setFormData({ name: "", contact: "", serviceType: "General Consultation", message: "", color: "#0066cc" });
        setFile(null);
      } else {
        setStatus({ text: "Server error. Please try again later.", isError: true, show: true });
      }
    } catch (error) {
      console.error(error);
      setStatus({ text: "Network error. Please check your connection.", isError: true, show: true });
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
    /* Removed all inset box-shadows */
  };

  return (
    <main style={{ 
      paddingTop: '160px', 
      paddingBottom: '100px', 
      paddingLeft: '8%', 
      paddingRight: '8%', 
      minHeight: '100vh', 
      display: 'flex', 
      justifyContent: 'center',
      backgroundColor: '#ffffff', /* Pure white */
      position: 'relative',
      overflow: 'hidden'
    }}>
      
      {/* 🔥 DELETED: Background neon radial-gradient blur */}

      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }} /* Snappy entrance, no Y-axis float */
        style={{ width: '100%', maxWidth: '650px', position: 'relative', zIndex: 1 }}
      >
        <Link href="/" style={{ 
            color: '#666666', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600, 
            display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '40px', 
            transition: 'color 0.2s ease', textTransform: 'uppercase', letterSpacing: '1px' 
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#000000'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#666666'}
        >
          <span style={{ fontSize: '1.2rem' }}>←</span> Back
        </Link>

        <h1 style={{ fontSize: 'clamp(3rem, 8vw, 4.5rem)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: '16px', color: '#000000' }}>
          Contact Us.
        </h1>
        <p style={{ color: '#666666', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '48px' }}>
          Submit a request, and we will discuss how to bring your project to reality.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          <div>
            <label style={{ display: 'block', color: '#000000', marginBottom: '8px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>Full Name</label>
            <input 
              required
              type="text" 
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = '#0066cc'}
              onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
            />
          </div>

          <div>
            <label style={{ display: 'block', color: '#000000', marginBottom: '8px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>Email or Phone</label>
            <input 
              required
              type="text" 
              placeholder="contact@domain.com"
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = '#0066cc'}
              onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
            />
          </div>

          <div>
            <label style={{ display: 'block', color: '#000000', marginBottom: '8px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>Service Type</label>
            <div style={{ position: 'relative' }}>
              <select 
                value={formData.serviceType}
                onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                style={{ 
                  ...inputStyle, 
                  appearance: 'none', 
                  cursor: 'pointer',
                }}
                onFocus={(e) => e.target.style.borderColor = '#0066cc'}
                onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
              >
                <option value="General Consultation" style={{ backgroundColor: '#ffffff', color: '#000000' }}>General Consultation</option>
                <option value="Architectural Visual" style={{ backgroundColor: '#ffffff', color: '#000000' }}>Architectural 3D Visualization</option>
                <option value="3D Product Design" style={{ backgroundColor: '#ffffff', color: '#000000' }}>3D Product Design</option>
                <option value="Web Engine" style={{ backgroundColor: '#ffffff', color: '#000000' }}>Web Development</option>
                <option value="Brand Identity" style={{ backgroundColor: '#ffffff', color: '#000000' }}>Brand Identity</option>
              </select>
              <div style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: '#000000', fontSize: '0.8rem' }}>▼</div>
            </div>
          </div>

          <AnimatePresence>
            {formData.serviceType === "3D Product Design" && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                style={{ display: 'flex', flexDirection: 'column', gap: '28px', overflow: 'hidden' }}
              >
                <div>
                  <label style={{ display: 'block', color: '#000000', marginBottom: '8px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>Desired Product Color</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', backgroundColor: '#ffffff', border: '1px solid #e0e0e0', borderRadius: '0', padding: '12px 16px', boxSizing: 'border-box' }}>
                    <div style={{
                      width: '40px', height: '40px', borderRadius: '0', overflow: 'hidden', border: '1px solid #e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <input 
                        type="color" 
                        value={formData.color}
                        onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                        style={{ width: '150%', height: '150%', border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}
                      />
                    </div>
                    <span style={{ color: '#000000', fontSize: '1rem', textTransform: 'uppercase', fontFamily: 'inherit', fontWeight: 600 }}>
                      {formData.color}
                    </span>
                  </div>
                </div>

                <div style={{ position: 'relative' }}>
                  <label style={{ display: 'block', color: '#000000', marginBottom: '8px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>
                    Reference or Blueprint (Optional)
                  </label>
                  
                  <motion.div 
                    style={{
                      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                      width: '100%', boxSizing: 'border-box', height: '160px',
                      backgroundColor: '#ffffff', border: '1px dashed #cccccc', borderRadius: '0',
                      cursor: 'pointer', textAlign: 'center', transition: 'border-color 0.2s ease',
                      padding: '20px', position: 'relative'
                    }}
                    whileHover={{ borderColor: '#0066cc' }} 
                  >
                    <input 
                      type="file" 
                      onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
                      style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer'
                      }}
                    />
                    
                    <div style={{ color: file ? '#0066cc' : '#666666', marginBottom: '12px', transition: 'color 0.2s ease' }}>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 16L12 8" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
                        <path d="M9 11L12 8 15 11" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
                        <path d="M8 16H16" stroke="currentColor" strokeWidth="2" strokeLinecap="square"/>
                      </svg>
                    </div>
                    
                    <p style={{ color: '#000000', fontSize: '1rem', fontWeight: 600, margin: 0 }}>
                      {file ? 'File ready for upload:' : 'Click or drag file here'}
                    </p>
                    <p style={{ color: '#666666', fontSize: '0.85rem', marginTop: '8px', margin: 0 }}>
                      {file ? file.name : '(Max 25MB: PDF, JPG, DWG, 3DS)'}
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label style={{ display: 'block', color: '#000000', marginBottom: '8px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700 }}>Project Description</label>
            <textarea 
              required
              rows={5}
              placeholder="Briefly describe your project..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              style={{ ...inputStyle, resize: 'vertical' }}
              onFocus={(e) => e.target.style.borderColor = '#0066cc'}
              onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
            />
          </div>

          <button 
            type="submit"
            style={{ 
              width: '100%', padding: '16px 0', marginTop: '8px', 
              backgroundColor: '#000000', color: '#ffffff', border: '1px solid #000000', borderRadius: '0', 
              fontSize: '1rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px',
              cursor: 'pointer', transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#0066cc';
              e.currentTarget.style.borderColor = '#0066cc';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#000000';
              e.currentTarget.style.borderColor = '#000000';
            }}
          >
            Submit Request
          </button>

          {status.show && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ 
                marginTop: '8px', textAlign: 'left', fontSize: '0.9rem', fontWeight: 600,
                padding: '16px', border: `1px solid ${status.isError ? '#cc0000' : '#0066cc'}`,
                color: status.isError ? '#cc0000' : '#0066cc',
                backgroundColor: '#ffffff'
              }}
            >
              {status.text}
            </motion.div>
          )}
        </form>

      </motion.div>
    </main>
  );
}