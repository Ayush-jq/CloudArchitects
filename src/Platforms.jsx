import styles from "./Platforms.module.css";
import aws from "./assets/logos/aws.svg";
import azure from "./assets/logos/azure.svg";
import gcp from "./assets/logos/gcp.svg";

export default function Platforms() {
  return (
    <section className={styles.section}>
      <h2>Cloud Platforms We Support</h2>

      <div className={styles.logos}>
        <img src={aws} alt="AWS" />
        <img src={azure} alt="Azure" />
        <img src={gcp} alt="Google Cloud" />
      </div>
    </section>
  );
}
