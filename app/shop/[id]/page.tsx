"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { projects } from "@/src/data/projects";

export default function ProductDetail() {
  const params = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const foundProduct = projects.find(p => String(p.id) === String(params.id));
    
    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      setProduct(null);
    }
    
    const timer = setTimeout(() => setLoading(false), 300); // Sped up the fake load time
    return () => clearTimeout(timer);
  }, [params.id]);

  const handleOrder = () => {
    if (!product) return;

    window.dispatchEvent(new CustomEvent("open-contact-modal", { 
      detail: { 
        serviceType: `Order: ${product.title}`,
        productId: product.id,
        messagePlaceholder: product.type === "custom" 
          ? "Please provide technical parameters or specifications..." 
          : "Please specify quantity and delivery details..."
      } 
    }));
  };

  // Clean, flat loading state
  if (loading) return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#000000' }}>
      <div style={{ letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 600, fontSize: '0.8rem', color: '#666666' }}>
        Loading product details...
      </div>
    </div>
  );

  // Minimalist 404 state
  if (!product) return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', color: '#000000', textAlign: 'center' }}>
      <h1 style={{ fontSize: '8rem', fontWeight: 700, margin: 0, color: '#000000' }}>404</h1>
      <p style={{ fontSize: '1.2rem', marginTop: '0', marginBottom: '32px', fontWeight: 400, color: '#666666' }}>Product not found.</p>
      <Link href="/shop" style={{ color: '#000000', fontWeight: 600, textDecoration: 'none', border: '1px solid #000000', padding: '16px 32px', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '1px', transition: 'all 0.2s ease' }}>
        Return to Store
      </Link>
    </div>
  );

  return (
    <main style={{ 
      paddingTop: '160px', paddingBottom: '100px', paddingLeft: '8%', paddingRight: '8%', 
      backgroundColor: '#ffffff', minHeight: '100vh', position: 'relative', overflow: 'hidden' 
    }}>
      
      {/* 🔥 DELETED: Radial gradient ambient light background */}

      <Link href="/shop" style={{ color: '#666666', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '56px', fontSize: '0.9rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px', transition: 'color 0.2s ease' }}>
        <span style={{ fontSize: '1.2rem' }}>←</span> Back to Store
      </Link>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }} style={{ position: 'relative', zIndex: 1 }}>
        
        {/* HEADER */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '40px', marginBottom: '72px' }}>
          <div>
            <div style={{ color: '#666666', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', fontWeight: 700, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '15px' }}>
              {product.category}
            </div>
            <h1 style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)', fontWeight: 700, margin: 0, letterSpacing: '-0.02em', color: '#000000', lineHeight: 1 }}>
              {product.title}
            </h1>
          </div>
          <div style={{ textAlign: 'left' }}>
            <p style={{ color: '#666666', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px', fontWeight: 600 }}>Market Value</p>
            <p style={{ fontSize: '3rem', fontWeight: 700, margin: 0, color: '#000000', letterSpacing: '-0.02em' }}>
               {product.price}
            </p>
          </div>
        </div>

        {/* VISUAL SHOWCASE BLOCK */}
        <div style={{ 
            width: '100%', height: '600px', backgroundColor: '#ffffff', border: '1px solid #e0e0e0', borderRadius: '0', 
            marginBottom: '80px', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', position: 'relative'
          }}
        >
           <div style={{ textAlign: 'center', color: '#666666', letterSpacing: '2px', textTransform: 'uppercase', fontSize: '1rem', fontWeight: 500 }}>
               Product Image Placeholder
           </div>
        </div>

        {/* CONTENT GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '80px', alignItems: 'start' }}>
          
          {/* Left Side: Specs & Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
            <section>
              <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '24px', letterSpacing: '-0.02em', color: '#000000' }}>Specifications</h2>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.7', color: '#666666', maxWidth: '800px' }}>
                {product.description}
              </p>
            </section>

            <section>
              <h3 style={{ fontSize: '0.85rem', color: '#000000', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '24px', fontWeight: 700 }}>Technologies</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                {product.techStack?.map((tech: string) => (
                  <span key={tech} style={{ padding: '12px 24px', backgroundColor: '#ffffff', border: '1px solid #e0e0e0', borderRadius: '0', fontSize: '0.9rem', fontWeight: 600, color: '#000000' }}>
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Right Side: Sticky Action Card */}
          <aside style={{ 
            backgroundColor: '#ffffff', border: '1px solid #e0e0e0', borderRadius: '0', padding: '48px', 
            position: 'sticky', top: '120px'
          }}>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '16px', letterSpacing: '-0.02em', color: '#000000' }}>Initiate Order</h3>
            <p style={{ color: '#666666', lineHeight: '1.6', marginBottom: '40px', fontSize: '1rem' }}>
              {product.type === "custom" 
                ? "This item requires custom configuration. Proceed to submit your technical requirements." 
                : "Ready for immediate deployment. Submit a request to begin the fulfillment process."}
            </p>

            <motion.button 
              onClick={handleOrder}
              whileHover={{ backgroundColor: '#0066cc', color: '#ffffff', borderColor: '#0066cc' }}
              style={{
                width: '100%', padding: '20px 0', borderRadius: '0', border: '1px solid #000000',
                backgroundColor: '#ffffff', color: '#000000', fontSize: '1rem', fontWeight: 600, 
                textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s ease', letterSpacing: '1px'
              }}
            >
              Order Product
            </motion.button>
            
            <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#666666', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
                 <span style={{ width: '8px', height: '8px', backgroundColor: '#000000', borderRadius: '0' }}></span>
                 Direct Delivery
               </div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#666666', fontSize: '0.85rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>
                 <span style={{ width: '8px', height: '8px', backgroundColor: '#000000', borderRadius: '0' }}></span>
                 Secure Processing
               </div>
            </div>
          </aside>

        </div>
      </motion.div>
    </main>
  );
}