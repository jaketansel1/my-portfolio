import type { Metadata } from "next";
import Image from "next/image";
import { Browser, CasePage, Figure, Img, NextProject, Phone, Placeholder, type Tone } from "../../../components/case/Case";
import { Block, ChapterHero, ChapterLayout, ChapterSection, Pair, PhoneRow, type Chapter } from "../../../components/case/Chapters";
import BeforeAfter from "../../../components/case/BeforeAfter";
import { gototherapyComparison } from "../../data/comparisons";
import ScrollShot from "../../../components/case/ScrollShot";
import StepShowcase, { type ShowcaseStep } from "../../../components/case/StepShowcase";
import { Browser as BrowserFrame } from "../../../components/ui/Device";
import Status from "../../../components/ui/Status";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "GoToTherapy — Jake Tansel",
  description:
    "An ongoing redesign of GoToTherapy, a UK platform for finding a therapist: a new creative direction, homepage, matching questionnaire and therapist discovery.",
};

/*
 * GoToTherapy: the homepage feature's off-white and charcoal. Visual first, short copy, the product's evolution told in
 * real screens. A first pass: the structure and visual foundations are in place, and each chapter will be refined in turn.
 *
 * Screens are captured with Playwright from the GoToTherapy app in development (1440×900 at 2×; phones 390×844 at 3×)
 * and the hero concepts from the homepage prototype. Matches and the directory show the app's fictional preview
 * profiles. Missing assets are marked with <Placeholder> (see each chapter).
 */
const paper: Tone = { bg: "#f5f4f0", fg: "#121211", muted: "rgb(18 18 17 / 0.64)", rule: "rgb(18 18 17 / 0.1)" };
const ink = "#121211";
const panel = "#eeede8";
const fill = "rgb(18 18 17 / 0.04)";

// The next project (LickLibrary), in its own near-black.
const night: Tone = { bg: "#0a0a0a", fg: "#f3f2ee", muted: "rgb(243 242 238 / 0.62)" };

const G = "/case/gototherapy";
const SITE = "gototherapy.co.uk";
const desk = (file: string, alt: string, height = 1500) => ({ src: `${G}/${file}.webp`, alt, width: 2400, height });
const mobile = (file: string, alt: string) => ({ src: `${G}/${file}.webp`, alt, width: 900, height: 1948 });

const chapters: Chapter[] = [
  { id: "overview", number: "01", title: "Overview" },
  { id: "human", number: "02", title: "A more human experience" },
  { id: "direction", number: "03", title: "Finding the right direction" },
  { id: "homepage", number: "04", title: "A new homepage" },
  { id: "matching", number: "05", title: "Finding the right therapist" },
  { id: "discovery", number: "06", title: "Discovering therapists" },
  { id: "professionals", number: "07", title: "The therapist experience" },
  { id: "admin", number: "08", title: "Behind the scenes" },
];
const [overview, human, direction, homepage, matching, discovery, professionals, admin] = chapters;

// 03: the three hero concepts from the prototype, in the order they were presented. Editorial was chosen.
const concepts = [
  { letter: "B", name: "Cinematic", file: "concept-cinematic", alt: "Concept B, Cinematic: a full-bleed photograph of a smiling woman holding a mug, with “Find someone who gets you.” over it" },
  { letter: "C", name: "Questionnaire", file: "concept-questionnaire", alt: "Concept C, Questionnaire: “Tell us what matters. We’ll find who fits.” with the first question of six beside a portrait" },
];

// 05: the questionnaire on desktop, from its introduction to the last question.
const questionSteps: ShowcaseStep[] = [
  { title: "Intro", note: "Six short questions, every one optional.", src: `${G}/q-desk-intro.webp`, alt: "The questionnaire’s introduction: “Let’s find someone who feels right for you.” with Let’s get started" },
  { title: "Topics", note: "What would you most like to talk about?", src: `${G}/q-desk-1.webp`, alt: "Question 1 of 6: choosing topics such as anxiety and low mood" },
  { title: "Approach", note: "Practical tools, understanding, or space to talk.", src: `${G}/q-desk-2.webp`, alt: "Question 2 of 6: what you would like from talking to someone" },
  { title: "Language", note: "The language that feels easiest.", src: `${G}/q-desk-3.webp`, alt: "Question 3 of 6: the language you would find it easiest to talk in" },
  { title: "Meeting", note: "In person, online, or both.", src: `${G}/q-desk-4.webp`, alt: "Question 4 of 6: meeting in person or online by video" },
  { title: "Availability", note: "When you are usually free.", src: `${G}/q-desk-5.webp`, alt: "Question 5 of 6: when you are usually free" },
  { title: "Budget", note: "What you could spend per session.", src: `${G}/q-desk-6.webp`, alt: "Question 6 of 6: what you could spend per session, with See my matches" },
];

export default function GoToTherapyCaseStudy() {
  return (
    <CasePage tone={paper} maxWidth="1240px" className={styles.page}>
      <ChapterLayout chapters={chapters} accent={ink} panel={panel} fill={fill}>
        {/* ───────── 01 Overview ───────── */}
        <ChapterHero
          chapter={overview}
          brand="GoToTherapy"
          label="Overview"
          title="A more human way to find a therapist."
          about="GoToTherapy helps people across the UK find a therapist, counsellor or coach who feels right. Every professional is checked by a person, and no one is ranked."
          role="I’m leading the redesign, from creative direction and product design to frontend development."
          facts={[
            { label: "Role", value: "Creative direction · Product design · Frontend" },
            { label: "Built with", value: "Next.js · React · TypeScript · Payload" },
            { label: "Timeline", value: "2026 – now" },
            { label: "Status", value: <Status /> },
          ]}
          action={<BeforeAfter {...gototherapyComparison} />}
        >
          <Figure caption="The redesigned homepage.">
            <Browser url={SITE} scheme="light" shot={{ src: "/gototherapy/home-desktop.webp", alt: "The redesigned GoToTherapy homepage: “Find someone who gets you.” beside three portraits of people at home", width: 2400, height: 1500 }} priority />
          </Figure>
        </ChapterHero>

        {/* ───────── 02 A more human experience ───────── */}
        <ChapterSection
          chapter={human}
          title="Less corporate. More human."
          intro={
            <p>
              Anh, GoToTherapy&rsquo;s founder, already had a website, but she wasn&rsquo;t happy with how it looked or how it
              felt. After our first conversation we set a new direction: more editorial, with more personality, less corporate
              and, above all, more human.
            </p>
          }
        >
          <ul className={styles.principles} aria-label="The new direction">
            <li>Editorial</li>
            <li>Personality</li>
            <li>Less corporate</li>
            <li>Human</li>
          </ul>
          {/* The homepage on main as it stood before the redesign (commit 4941972, 17 Nov 2026), rendered at 1440×900. */}
          <Block>
            <Figure caption="The homepage before the redesign.">
              <Browser url={SITE} scheme="light" shot={desk("original-home", "The original GoToTherapy homepage: “Tell us what matters. We’ll show you who fits.” in navy serif, with the first of six questions in a white card beside three photographs")} />
            </Figure>
          </Block>
        </ChapterSection>

        {/* ───────── 03 Finding the right direction ───────── */}
        <ChapterSection
          chapter={direction}
          title="Three directions, one clear favourite."
          intro={
            <p>
              I designed three homepage hero concepts and presented them to Anh. She loved the editorial direction, and it became
              the foundation for the wider redesign.
            </p>
          }
        >
          <figure className={styles.concept} data-chosen="">
            <BrowserFrame scheme="light">
              <Image src={`${G}/concept-editorial.webp`} alt="Concept A, Editorial: “Find someone who gets you.” beside three overlapping portraits of people at home" width={2400} height={1500} unoptimized />
            </BrowserFrame>
            <figcaption className={styles.conceptMeta}>
              <span className={styles.conceptName}>
                <span className={styles.conceptLetter}>A</span>
                Editorial
              </span>
              <span className={styles.chosen}>Chosen direction</span>
            </figcaption>
          </figure>
          <Pair className={styles.concepts}>
            {concepts.map((c) => (
              <figure key={c.letter} className={styles.concept}>
                <BrowserFrame scheme="light">
                  <Image src={`${G}/${c.file}.webp`} alt={c.alt} width={2400} height={1500} unoptimized />
                </BrowserFrame>
                <figcaption className={styles.conceptMeta}>
                  <span className={styles.conceptName}>
                    <span className={styles.conceptLetter}>{c.letter}</span>
                    {c.name}
                  </span>
                </figcaption>
              </figure>
            ))}
          </Pair>
        </ChapterSection>

        {/* ───────── 04 A new homepage ───────── */}
        {/* VIDEO TO COME: a screen recording of the homepage (16:10) can lead this chapter, above the scrollable page. */}
        <ChapterSection chapter={homepage} title="Photography and type, set like a magazine.">
          <Figure caption="The whole homepage. Scroll inside the frame to explore it.">
            <BrowserFrame url={SITE} scheme="light">
              <ScrollShot
                src={`${G}/home-full.webp`}
                width={2400}
                height={13385}
                aspect="16 / 10"
                alt="The full redesigned homepage, top to bottom: the hero, a trust strip, What’s on your mind?, stories in people’s own words, therapist portraits, Near you or from home, A first session is a conversation, Before you begin articles, a band for professionals, and questions people ask."
              />
            </BrowserFrame>
          </Figure>
          <Block>
            <Img {...desk("home-first-session", "A first session is a conversation, not a commitment: a full-bleed photograph of a session with a short reassurance and What to expect", 1202)} className={styles.section} />
          </Block>
          <Pair className={styles.sections}>
            <Img {...desk("home-topics", "What’s on your mind?: a photograph beside a list of topics and coaching", 1372)} className={styles.section} />
            <Img {...desk("home-access", "Near you, or from home: in-person and online photographs beside a list of towns and cities", 1263)} className={styles.section} />
          </Pair>
          <Pair className={styles.sections}>
            <Img {...desk("home-professionals", "Are you a therapist or coach?: a portrait on a charcoal band, with List your practice", 1377)} className={styles.section} />
            <Img {...desk("home-faq", "Questions people ask: the homepage FAQ", 1332)} className={styles.section} />
          </Pair>
        </ChapterSection>

        {/* ───────── 05 Finding the right therapist ───────── */}
        <ChapterSection
          chapter={matching}
          title="Six short questions."
          intro={<p>One question at a time, each one optional, and the answers stay in the visitor&rsquo;s browser.</p>}
        >
          <StepShowcase url={SITE} steps={questionSteps} width={2400} height={1500} stepMs={2600} label="Questionnaire steps" compact />
          <Block>
            <PhoneRow columns={4}>
              <Phone shot={mobile("q-mob-intro", "The questionnaire’s introduction on a phone")} />
              <Phone shot={mobile("q-mob-1", "Question 1 on a phone: topics, with two chosen")} />
              <Phone shot={mobile("q-mob-2", "Question 2 on a phone: what you would like from talking to someone")} />
              <Phone shot={mobile("q-mob-6", "Question 6 on a phone: budget per session")} />
            </PhoneRow>
          </Block>
        </ChapterSection>

        {/* ───────── 06 Discovering therapists ───────── */}
        <ChapterSection
          chapter={discovery}
          title="Matches, with a reason for each."
          intro={<p>The questionnaire ends on a set of matches, each with why it fits. The whole directory is always a click away.</p>}
        >
          <Figure caption="Your matches. (The app’s fictional preview profiles.)">
            <Browser url={`${SITE}/find/results`} scheme="light" shot={desk("matches-desk", "Meet your matches: five professionals with photographs, prices, formats and Why we matched you")} />
          </Figure>
          <Block className={styles.browseRow}>
            <Figure caption="Browse professionals: search, filters and the full directory.">
              <Browser url={`${SITE}/find-a-therapist`} scheme="light" shot={desk("browse-desk", "Find a therapist: a search bar for location, topic, format and language, filters, and profile cards")} />
            </Figure>
            <div className={styles.browsePhones}>
              <Phone shot={mobile("matches-mob", "Your matches on a phone")} />
              <Phone shot={mobile("browse-mob", "Browse professionals on a phone")} />
            </div>
          </Block>
          {/* ASSET NEEDED: the redesigned therapist profile page. */}
          <Block>
            <Placeholder
              label="Therapist profiles"
              note="The redesigned profile page, on desktop and mobile."
              aspect="16 / 10"
              spec="16:10 · 2400×1500 desktop · 900×1948 phone · webp"
            />
          </Block>
        </ChapterSection>

        {/* ───────── 07 The therapist experience (in progress) ───────── */}
        <ChapterSection
          chapter={professionals}
          lead={<Status tone="progress" className={styles.progress} />}
          title="For the professionals, too."
          intro={<p>The professional-facing side of the platform: joining, being verified and keeping a profile up to date.</p>}
        >
          {/* ASSET NEEDED: the professional experience, as it develops. */}
          <Placeholder label="The therapist experience" note="Joining, verification and the professional’s own profile." aspect="16 / 10" />
        </ChapterSection>

        {/* ───────── 08 Behind the scenes (in progress) ───────── */}
        <ChapterSection
          chapter={admin}
          lead={<Status tone="progress" className={styles.progress} />}
          title="The operational side."
          intro={<p>The admin panel the GoToTherapy team uses to run the platform day to day.</p>}
        >
          {/* ASSET NEEDED: the admin panel, as it develops. */}
          <Placeholder label="The admin panel" note="The team’s view of professionals, verification and the platform’s content." aspect="16 / 10" />
        </ChapterSection>

        {/* Ending: no results section. The project is still going. */}
        <section className={styles.ongoing} aria-label="Project status">
          <Status className={styles.ongoingStatus} />
          <p className={styles.ongoingLine}>The platform keeps evolving, and this case study will grow with it.</p>
        </section>
      </ChapterLayout>

      <NextProject
        number="02"
        title="LickLibrary"
        href="/work/licklibrary"
        line="Redesigning and shipping new experiences across an established guitar-learning platform."
        tone={night}
        compact
        media={<Browser url="licklibrary.com" scheme="dark" shot={{ src: "/case/licklibrary/hero-course.webp", alt: "LickLibrary course page", width: 2400, height: 1500 }} />}
      />
    </CasePage>
  );
}
