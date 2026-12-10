import { credentials } from "../content/credentials";
import type { Credential } from "../content/credentials";
import { CredentialPreview } from "./CredentialPreview";
import styles from "./CertificationSection.module.css";

function CredentialCard({ credential }: { credential: Credential }) {
  const { issuer, title, issueDate, programPeriod, description, preview, verificationUrl } = credential;
  return (
    <li className={styles.card}>
      <article>
        <p className={styles.issuer}>{issuer}</p>
        <h3>{title}</h3>
        {issueDate && <p className={styles.date}>Issued <time dateTime={issueDate.iso}>{issueDate.label}</time></p>}
        {programPeriod && <p className={styles.date}>Program · {programPeriod}</p>}
        {description && <p className={styles.description}>{description}</p>}
        {preview && <CredentialPreview title={title} image={preview} />}
        {verificationUrl && <a className={styles.verification} href={verificationUrl}>Verify credential <span aria-hidden="true">↗</span></a>}
      </article>
    </li>
  );
}

export function CertificationSection() {
  return (
    <section id="certifications" className={styles.section} aria-labelledby="certifications-title">
      <header className={styles.header}>
        <p>06 / CERTIFICATIONS</p>
        <h2 id="certifications-title">Learning Never Stops.</h2>
        <div>Building knowledge. Applying it. Going further.</div>
      </header>
      <ul className={styles.analytics} aria-label="Analytics credentials">
        {credentials.filter(({ group }) => group === "analytics").map((credential) => <CredentialCard key={credential.title} credential={credential} />)}
      </ul>
      <h3 className={styles.secondaryTitle}>Banking training credentials</h3>
      <ul className={styles.banking} aria-label="Banking training credentials">
        {credentials.filter(({ group }) => group === "banking").map((credential) => <CredentialCard key={credential.title} credential={credential} />)}
      </ul>
    </section>
  );
}
