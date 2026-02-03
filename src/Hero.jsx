import styles from "./Hero.module.css";
import heroImg from "./assets/illustrations/cloud-architecture.png";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1>Enterprise-Grade Cloud Infrastructure</h1>
        <p>
          We design and operate secure, scalable, and compliant cloud platforms
          for mission-critical workloads.
        </p>

        <div className={styles.actions}>
          <button>Architecture Review</button>
          <button className={styles.secondary}>View Capabilities</button>
        </div>
      </div>

      <div className={styles.visual}>
        <img src={heroImg} alt="Cloud Architecture Illustration" />
      </div>
    </section>
  );
}
