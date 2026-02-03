import styles from "./Architecture.module.css";
import diagram from "./assets/diagrams/reference-architecture.jpg";

export default function Architecture() {
  return (
    <section className={styles.section}>
      <h2>Reference Cloud Architecture</h2>
      <p>
        Designed for high availability, fault tolerance, and security by default.
      </p>
      <img
        src={diagram}
        alt="Reference Cloud Architecture"
        className={styles.diagram}
      />
    </section>
  );
}
