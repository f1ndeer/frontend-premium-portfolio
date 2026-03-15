"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./ContactModal.module.css"; // Import the CSS module

export default function ContactModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [serviceType, setServiceType] = useState("");
  const [productId, setProductId] = useState("");
  
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    message: ""
  });
  
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState({ text: "", isError: false });

  useEffect(() => {
    const handleOpen = async (e: any) => {
      setServiceType(e.detail?.serviceType || "General Consultation");
      setProductId(String(e.detail?.productId || ""));
      setIsOpen(true);

      const token = localStorage.getItem("token");
      if (token) {
        try {
          const res = await fetch("http://localhost:5000/api/me", {
            headers: { "Authorization": `Bearer ${token}` }
          });
          if (res.ok) {
            const user = await res.json();
            setFormData(prev => ({ 
              ...prev, 
              name: user.name, 
              contact: user.email 
            }));
          }
        } catch (err) { 
          console.log("Profile not synced"); 
        }
      }
    };

    window.addEventListener("open-contact-modal", handleOpen);
    return () => window.removeEventListener("open-contact-modal", handleOpen);
  }, []);

  const closeModal = () => {
    setIsOpen(false);
    setTimeout(() => {
      setStatus({ text: "", isError: false });
      setFormData({ name: "", contact: "", message: "" });
      setFile(null);
      setProductId("");
    }, 200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ text: "Processing request...", isError: false });

    const token = localStorage.getItem("token");

    try {
      const submitData = new FormData();
      submitData.append("name", formData.name);
      submitData.append("contact", formData.contact);
      submitData.append("serviceType", serviceType);
      submitData.append("message", formData.message);
      submitData.append("productId", productId); 
      
      if (file) submitData.append("file", file);

      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          ...(token && { "Authorization": `Bearer ${token}` })
        },
        body: submitData 
      });

      if (res.ok) {
        setStatus({ text: "Request submitted successfully.", isError: false });
        window.dispatchEvent(new Event("auth-success")); 
        setTimeout(closeModal, 1500);
      } else {
        const errorData = await res.json();
        setStatus({ text: `Error: ${errorData.error || "Submission failed"}`, isError: true });
      }
    } catch (error) {
      console.error(error);
      setStatus({ text: "Network error. Please try again.", isError: true });
    }
  };

  if (!isOpen) return null;

  const needsFileUpload = serviceType.toLowerCase().includes("3d") || serviceType.toLowerCase().includes("print") || serviceType.toLowerCase().includes("design");

  return (
    <div className={styles.overlay}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.2 }}
        className={styles.modal}
      >
        <button onClick={closeModal} className={styles.closeButton}>
          ✕
        </button>

        <h2 className={styles.title}>
          Initiate Request
        </h2>
        <p className={styles.subtitle}>
           {serviceType}
        </p>

        <form onSubmit={handleSubmit} className={styles.form}>
          
          <div className={styles.inputGroup}>
            <label className={styles.label}>Full Name</label>
            <input 
              required type="text" placeholder="John Doe"
              value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})}
              className={styles.input}
            />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Email / Phone</label>
            <input 
              required type="text" placeholder="contact@domain.com"
              value={formData.contact} onChange={(e) => setFormData({...formData, contact: e.target.value})}
              className={styles.input}
            />
          </div>

          <AnimatePresence>
            {needsFileUpload && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} style={{ overflow: 'hidden' }}>
                <div className={styles.fileDrop}>
                  <input type="file" onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)} className={styles.fileInput} />
                  <p className={`${styles.fileText} ${file ? styles.fileTextActive : ''}`}>
                    {file ? file.name : 'Attach Reference File'}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Project Details</label>
            <textarea 
              required rows={3} placeholder="Please provide technical requirements..."
              value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}
              className={`${styles.input} ${styles.textarea}`}
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Confirm Order
          </button>

          {status.text && (
            <div className={`${styles.statusMessage} ${status.isError ? styles.statusError : styles.statusSuccess}`}>
              {status.text}
            </div>
          )}
        </form>
      </motion.div>
    </div>
  );
}