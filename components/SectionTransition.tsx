import styles from "./SectionTransition.module.css";

export function SectionTransition({ kind }: { kind: "connections" | "purpose" }) {
  return (
    <div className={styles.band} aria-hidden="true">
      <div className={styles.surface} data-experience={kind} data-scene="static">
        <svg className={styles.poster} viewBox="0 0 720 90" preserveAspectRatio="none" focusable="false">
          {kind === "connections" ? (
            <>
              <path d="M110 62L203 31L288 54L363 30L453 59L539 31L622 53M203 31L288 24L363 30M363 30L408 18L453 59" />
              <circle cx="110" cy="62" r="3" /><circle cx="203" cy="31" r="3" /><circle cx="288" cy="54" r="3" />
              <circle cx="363" cy="30" r="4" /><circle cx="453" cy="59" r="3" /><circle cx="539" cy="31" r="3" /><circle cx="622" cy="53" r="3" />
            </>
          ) : (
            <>
              <path d="M89 46C178 83 253 82 354 47S533 9 630 48M110 58C190 86 269 76 354 48S517 17 609 39" />
              <circle cx="89" cy="46" r="3" /><circle cx="207" cy="72" r="3" /><circle cx="354" cy="47" r="4" /><circle cx="491" cy="24" r="3" /><circle cx="630" cy="48" r="3" />
            </>
          )}
        </svg>
      </div>
    </div>
  );
}
