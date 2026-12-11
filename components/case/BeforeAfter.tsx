"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import ScrollShot from "./ScrollShot";
import styles from "./BeforeAfter.module.css";

/** Captures no taller than this (height / width) are a single screen, e.g. 16:10, and are shown without scrolling. */
const SCREEN_RATIO = 0.7;

/*
 * Before & after: a trigger (a black button) that opens a near full-screen comparison of a
 * redesign, page by page. Three views: the original, the redesign, or both side by side (on phones, side by side becomes
 * a swipe between the two). Each capture is a long, full-page screenshot scrolled inside its frame; side by side, the two
 * scroll together unless the visitor unlinks them. A capture that doesn't exist yet shows a labelled placeholder.
 *
 * Reusable across redesign case studies: pass the pages, the site and the project name. Colours follow the page's tone
 * (--bg / --fg / --muted / --rule), so the button reads black on a light case study and light on a dark one.
 */

export type CompareShot = { src: string; width: number; height: number; alt: string };

export type ComparePage = {
  id: string;
  /** The page's name in the navigation, e.g. "Homepage". */
  label: string;
  /** The page's path, shown in each frame's address bar, e.g. "/find-a-therapist". */
  path?: string;
  /** The original page. Leave out to show a placeholder until the capture exists. */
  before?: CompareShot;
  /** The redesigned page. Leave out to show a placeholder until the capture exists. */
  after?: CompareShot;
  /** Shown on placeholders: what to capture, e.g. "Full-page capture · 2400 wide · webp". */
  spec?: string;
  /**
   * The same page on a phone. When given, a Desktop / Mobile switch appears for this page; the phone captures show at
   * phone width, centred in each frame. Leave a side out to show a placeholder for it.
   */
  mobile?: { before?: CompareShot; after?: CompareShot };
  /** A short qualifier beside the page's name in the footer, e.g. "Early prototype". */
  note?: string;
};

type Mode = "before" | "side" | "after";
type Side = "before" | "after";
type Device = "desktop" | "mobile";

const MODES: { id: Mode; label: string }[] = [
  { id: "before", label: "Before" },
  { id: "side", label: "Side by side" },
  { id: "after", label: "After" },
];

export default function BeforeAfter({
  project,
  site,
  pages,
  label = "Before & after",
  beforeLabel = "Before",
  afterLabel = "After",
  defaultMode = "side",
  color,
  textColor,
  arrow = true,
  className,
  triggerClassName,
}: {
  /** The project's name, shown in the viewer's header. */
  project: string;
  /** The site's domain, shown in each frame's address bar. */
  site?: string;
  pages: ComparePage[];
  label?: string;
  beforeLabel?: string;
  afterLabel?: string;
  defaultMode?: Mode;
  /** The button's fill, e.g. the project's brand colour. Defaults to the page's foreground. */
  color?: string;
  /** The button's text colour. Defaults to the page's background. */
  textColor?: string;
  /** Show the diagonal arrow after the label. */
  arrow?: boolean;
  /** Extra class for the wrapper. */
  className?: string;
  /** Extra class for the button, to restyle it in another context (e.g. a secondary button on the homepage). */
  triggerClassName?: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<Mode>(defaultMode);
  const [linked, setLinked] = useState(true);
  const [device, setDevice] = useState<Device>("desktop");
  const page = pages[index];
  const count = pages.length;
  // The switch shows whenever any page has a phone version, so the header doesn't jump between pages; a page without
  // one shows desktop, and the choice comes back on the next page that has one.
  const hasMobile = pages.some((p) => p.mobile);
  const onMobile = device === "mobile" && !!page.mobile;
  const sideLabel = { before: beforeLabel, after: afterLabel };
  const titleId = `before-after-${project.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  const go = (next: number) => setIndex((next + count) % count);

  const open = () => {
    // On a phone, phone captures read best: start there (desktop captures are a tap away).
    if (window.matchMedia("(max-width: 720px)").matches) setDevice("mobile");
    dialog.current?.showModal();
    // The page behind stays put while the viewer is open.
    document.documentElement.style.overflow = "hidden";
  };
  const close = () => dialog.current?.close();

  // Restore page scrolling however the dialog closes (Esc, backdrop, the close button).
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const restore = () => {
      document.documentElement.style.overflow = "";
    };
    el.addEventListener("close", restore);
    return () => {
      el.removeEventListener("close", restore);
      restore();
    };
  }, []);

  // A new page or view starts at Before (on phones, side by side is a horizontal swipe).
  useEffect(() => {
    stage.current?.scrollTo({ left: 0 });
  }, [index, mode, onMobile]);

  // Side by side, the two frames scroll together, in proportion (the pages differ in length).
  useEffect(() => {
    const el = stage.current;
    if (!el || mode !== "side" || !linked) return;
    let echo: Element | null = null;
    const onScroll = (event: Event) => {
      const source = event.target;
      if (!(source instanceof HTMLElement) || source.getAttribute("role") !== "region") return;
      // Ignore the scroll event caused by our own update of the other frame.
      if (echo === source) {
        echo = null;
        return;
      }
      const ratio = source.scrollTop / Math.max(1, source.scrollHeight - source.clientHeight);
      el.querySelectorAll<HTMLElement>("[role=region]").forEach((other) => {
        if (other === source) return;
        const target = ratio * (other.scrollHeight - other.clientHeight);
        if (Math.abs(other.scrollTop - target) < 1) return;
        echo = other;
        other.scrollTop = target;
      });
    };
    // Scroll events don't bubble, so listen in the capture phase.
    el.addEventListener("scroll", onScroll, true);
    return () => el.removeEventListener("scroll", onScroll, true);
  }, [mode, linked, index, onMobile]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (count < 2) return;
    if (event.key === "ArrowRight") go(index + 1);
    else if (event.key === "ArrowLeft") go(index - 1);
  };

  const sides: Side[] = mode === "side" ? ["before", "after"] : [mode];

  return (
    <div className={`${styles.root} ${className ?? ""}`}>
      <button
        type="button"
        className={`${styles.trigger} ${triggerClassName ?? ""}`}
        style={{ "--trigger-bg": color, "--trigger-fg": textColor } as CSSProperties}
        onClick={open}
        aria-haspopup="dialog"
      >
        <CompareIcon />
        <span>{label}</span>
        {arrow ? (
          <span className={styles.arrow} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </span>
        ) : null}
      </button>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={titleId}
        onKeyDown={onKeyDown}
        // A click on the backdrop lands on the dialog itself; everything inside is covered by the panel.
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        <div className={styles.panel}>
          <header className={styles.head}>
            <div className={styles.title}>
              <span className={styles.project} id={titleId}>
                {project}
              </span>
              <span className={styles.kicker}>{label}</span>
            </div>

            <nav className={styles.pages} aria-label="Pages">
              {pages.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  className={styles.pageTab}
                  aria-current={i === index ? "page" : undefined}
                  onClick={() => setIndex(i)}
                >
                  {p.label}
                </button>
              ))}
            </nav>

            <div className={styles.controls}>
              {hasMobile ? (
                <div className={styles.modes} role="group" aria-label="Device">
                  <button type="button" className={styles.mode} aria-pressed={!onMobile} onClick={() => setDevice("desktop")}>
                    Desktop
                  </button>
                  <button
                    type="button"
                    className={styles.mode}
                    aria-pressed={onMobile}
                    disabled={!page.mobile}
                    title={page.mobile ? undefined : "No phone version of this page"}
                    onClick={() => setDevice("mobile")}
                  >
                    Mobile
                  </button>
                </div>
              ) : null}
              <div className={styles.modes} role="group" aria-label="View">
                {MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={styles.mode}
                    data-mode={m.id}
                    aria-pressed={mode === m.id}
                    onClick={() => setMode(m.id)}
                  >
                    {m.id === "side" ? m.label : sideLabel[m.id as Side]}
                  </button>
                ))}
              </div>
            </div>

            <button type="button" className={styles.close} onClick={close} aria-label="Close">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </header>

          <div ref={stage} className={styles.stage} data-mode={mode}>
            {sides.map((side) => (
              <Pane
                key={`${page.id}-${onMobile ? "mobile" : "desktop"}-${side}`}
                side={side}
                label={sideLabel[side]}
                page={page}
                site={site}
                mobile={onMobile}
                shot={onMobile ? page.mobile?.[side] : page[side]}
              />
            ))}
          </div>

          <footer className={styles.foot}>
            <button type="button" className={styles.step} onClick={() => go(index - 1)} disabled={count < 2}>
              <Chevron flip />
              <span>Previous</span>
            </button>

            <div className={styles.status}>
              <span className={styles.counter}>
                {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
              <span className={styles.pageName} aria-live="polite">
                {page.label}
              </span>
              {page.note ? <span className={styles.note}>{page.note}</span> : null}
              {mode === "side" ? (
                <button type="button" className={styles.link} aria-pressed={linked} onClick={() => setLinked((v) => !v)}>
                  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
                  </svg>
                  {linked ? "Scroll linked" : "Scroll unlinked"}
                </button>
              ) : null}
            </div>

            <button type="button" className={styles.step} data-next="" onClick={() => go(index + 1)} disabled={count < 2}>
              <span>Next</span>
              <Chevron />
            </button>
          </footer>
        </div>
      </dialog>
    </div>
  );
}

function Pane({
  side,
  label,
  page,
  site,
  mobile,
  shot,
}: {
  side: Side;
  label: string;
  page: ComparePage;
  site?: string;
  mobile: boolean;
  shot?: CompareShot;
}) {
  const address = site ? `${site}${page.path && page.path !== "/" ? page.path : ""}` : page.path;
  return (
    <section className={styles.pane} data-side={side} aria-label={`${label}: ${page.label}`}>
      <div className={styles.bar}>
        <span className={styles.side}>{label}</span>
        {address ? <span className={styles.address}>{address}</span> : null}
      </div>
      <div className={styles.view} data-device={mobile ? "mobile" : undefined}>
        {shot && !mobile && shot.height / shot.width <= SCREEN_RATIO ? (
          // A single-screen capture: nothing to scroll, so it sits still at the top of the frame.
          <div className={styles.still}>
            <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} unoptimized />
          </div>
        ) : shot ? (
          <ScrollShot
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt={shot.alt}
            aspect="16 / 10"
            fade={false}
            frameClassName={styles.shot}
          />
        ) : (
          // ASSET NEEDED: a clearly labelled stand-in until the capture exists.
          <div className={styles.placeholder}>
            <span className={styles.placeholderTag}>Asset needed</span>
            <span className={styles.placeholderLabel}>
              {label} · {page.label}
              {mobile ? " · mobile" : ""}
            </span>
            <span className={styles.placeholderNote}>
              {side === "before"
                ? `This page on the original site, before the redesign: ${mobile ? "a phone capture" : "a full-page capture"}.`
                : `This page as redesigned: ${mobile ? "a phone capture" : "a full-page capture"}.`}
            </span>
            <span className={styles.placeholderSpec}>
              {mobile ? "Phone · 390×844 at 900×1948 · webp" : (page.spec ?? "Full-page capture · 2400 wide · webp")}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

/** Two frames, one filled: the comparison mark. */
function CompareIcon() {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <path d="M12 2.5v19" strokeLinecap="round" />
      <path d="M12 4.5h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-7z" fill="currentColor" stroke="none" opacity="0.4" />
    </svg>
  );
}

function Chevron({ flip }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={flip ? { rotate: "180deg" } : undefined}>
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}
