import styles from "./Status.module.css";

/*
 * A small status line: a dot and a label.
 *  - "ongoing" (default): green, for work still being designed and built ("Ongoing project"). The dot matches the
 *    portfolio's "Live" dots (Chapters .live, the Work page's liveDot), with a faint ring breathing out from it slowly.
 *  - "progress": a muted amber dot that stays still, for a part of a case study still to be written ("In progress").
 * Text colour comes from the context (currentColor), so it sits on light or dark grounds. Reduced motion: no pulse.
 */
export default function Status({
  label,
  tone = "ongoing",
  className,
}: {
  label?: string;
  tone?: "ongoing" | "progress";
  className?: string;
}) {
  return (
    <span className={`${styles.status} ${className ?? ""}`} data-tone={tone}>
      <span className={styles.dot} aria-hidden="true" />
      {label ?? (tone === "progress" ? "In progress" : "Ongoing project")}
    </span>
  );
}
