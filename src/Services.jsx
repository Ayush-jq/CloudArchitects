import styles from "./Services.module.css";

export default function Services() {
  return (
    <section className={styles.section}>
      <h2>What We Deliver</h2>
      <ul>
        <li>Infrastructure as Code (Terraform)</li>
        <li>Kubernetes & Containers</li>
        <li>CI/CD Pipelines</li>
        <li>Cloud Security & Compliance</li>
      </ul>
    </section>
  );
}
