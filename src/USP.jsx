import styles from "./USP.module.css";

export default function USP() {
  return (
    <section className={styles.section}>
      <h2>Why Enterprises Choose Us</h2>
      <div className={styles.grid}>
        <div>High Availability</div>
        <div>Security by Design</div>
        <div>Cost Optimization</div>
      </div>
    </section>
  );
}
