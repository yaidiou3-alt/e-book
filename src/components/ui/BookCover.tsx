import { site, product } from "@/lib/config";
import styles from "./BookCover.module.css";

interface BookCoverProps {
  className?: string;
}

/**
 * Couverture 3D du livre, réalisée entièrement en CSS (transformées 3D +
 * container queries). Aucune image bitmap : rendu net sur tous les écrans,
 * poids quasi nul, et facile à faire évoluer si le texte de couverture
 * change. Le survol (desktop uniquement) rapproche légèrement le livre du
 * lecteur — voir BookCover.module.css.
 */
export function BookCover({ className = "" }: BookCoverProps) {
  const edition = new Date().getFullYear();

  return (
    <div className={`${styles.wrapper} ${className}`}>
      <div
        className={styles.scene}
        role="img"
        aria-label={`Couverture du guide ${site.name} : ${site.subtitle}`}
      >
        <div className={styles.glow} aria-hidden="true" />
        <div className={styles.shadow} aria-hidden="true" />

        <div className={styles.book} aria-hidden="true">
          <div className={`${styles.face} ${styles.top}`} />
          <div className={`${styles.face} ${styles.right}`} />
          <div className={`${styles.face} ${styles.front}`}>
            <span className={styles.eyebrow}>Guide complet</span>

            <div className={styles.titleBlock}>
              <p className={styles.title}>
                <span>LIFE</span>
                <span>MAXING</span>
              </p>
              <div className={styles.rule} />
              <p className={styles.tagline}>{site.pillars.join(" · ")}</p>
            </div>

            <div className={styles.footerRow}>
              <span>Édition {edition}</span>
              <span className={styles.monogram}>LM</span>
              <span>{product.pageCount} pages</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
