"use client";

import { useId, useRef, useState } from "react";
import type { Credential } from "../content/credentials";
import styles from "./CertificationSection.module.css";

export function CredentialPreview({ title, image }: { title: string; image: NonNullable<Credential["preview"]> }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const label = useId();
  const [opened, setOpened] = useState(false);

  return (
    <>
      <button type="button" className={styles.previewButton} ref={trigger} aria-haspopup="dialog"
        onClick={() => {
          setOpened(true);
          dialog.current?.showModal();
          closeButton.current?.focus();
        }}>Preview certificate</button>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={label}
        onCancel={(event) => {
          event.preventDefault();
          event.currentTarget.close();
        }}
        onClose={() => trigger.current?.focus()}>
        <div className={styles.dialogHeader}>
          <h4 id={label}>{title}</h4>
          <button type="button" ref={closeButton} onClick={() => dialog.current?.close()}>Close</button>
        </div>
        {opened && <img src={image.src} alt={image.alt} width={image.width} height={image.height} />}
        <a href={image.src} target="_blank" rel="noopener">Open full-size certificate (new tab)</a>
      </dialog>
    </>
  );
}
