import styles from "./printingExperience.module.css";

export function PrintingFallback() {
  return (
    <div className={styles.fallback} role="img" aria-label="A technical outline of an FDM printer building a spiral vase">
      <div className={styles.fallbackFrame}>
        <span className={styles.fallbackRail} />
        <span className={styles.fallbackHead} />
        <span className={styles.fallbackObject} />
        <span className={styles.fallbackBed} />
      </div>
      <span>LOADING MANUFACTURING CELL</span>
    </div>
  );
}

