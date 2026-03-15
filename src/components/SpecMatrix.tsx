"use client";
import styles from "./SpecMatrix.module.css";

const specs = [
  {
    label: "Макс. Точность",
    value: "0.05 мм"
  },
  {
    label: "Габариты камеры",
    value: "300×300 мм"
  },
  {
    label: "Объем партии",
    value: "От 1 шт."
  },
  {
    label: "Срок выдачи",
    value: "24 часа"
  }
];

export default function SpecMatrix() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <span>Спецификация модуля</span>
        <div className={styles.headerLine}></div>
      </div>

      <div className={styles.grid}>
        {specs.map((spec, index) => (
          <div key={index} className={styles.cell}>
            <span className={styles.label}>{spec.label}</span>
            <span className={styles.value}>{spec.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}