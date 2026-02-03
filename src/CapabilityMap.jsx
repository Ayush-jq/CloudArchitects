import styles from "./CapabilityMap.module.css";

export default function CapabilityMap() {
  return (
    <section className={styles.section}>
      <h2>How We Engineer Reliable Cloud Platforms</h2>

      <div className={styles.stack}>
        <div className={styles.layer}>User Traffic & APIs</div>
        <div className={styles.layer}>Edge, CDN & Load Balancers</div>
        <div className={styles.layer}>Compute & Kubernetes</div>
        <div className={styles.layer}>Data, Storage & Backups</div>
        <div className={styles.layer}>Security, IAM & Monitoring</div>
      </div>
    </section>
  );
}
