// src/app/page.tsx
 // Подключаем отзывы

import Cases from "@/src/components/Cases";
import Hero from "@/src/components/Hero";
import ProductShowcase from "@/src/components/ProductShowcase";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProductShowcase />
      
    </main>
  );
}