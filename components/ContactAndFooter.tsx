import { contactChannels, footerIdentity } from "../content/contact";
import styles from "./ContactAndFooter.module.css";

export function Contact() {
  const primary = contactChannels[0];
  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>07 / GET IN TOUCH</p>
        <h2 id="contact-title">Let's Turn Data Into Better Decisions.</h2>
        <p className={styles.message}>I'm looking for opportunities to apply analytical thinking, business understanding, and data-driven insights to real-world challenges.</p>
        <a className={styles.cta} href={primary.href} aria-label={`Let's Connect on ${primary.label}`}>Let's Connect <span aria-hidden="true">↗</span></a>
        <nav className={styles.directLinks} aria-label="Other contact options">
          {contactChannels.slice(1).map((channel) => <a key={channel.label} href={channel.href}>{channel.label}</a>)}
        </nav>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div><strong>{footerIdentity.name}</strong><small>© {footerIdentity.copyrightYear} {footerIdentity.name}</small></div>
        <nav aria-label="Footer navigation">
          {contactChannels.map((channel) => <a key={channel.label} href={channel.href}>{channel.label} <span aria-hidden="true">↗</span></a>)}
          <a href="#home">Back to Top <span aria-hidden="true">↑</span></a>
        </nav>
      </div>
    </footer>
  );
}
