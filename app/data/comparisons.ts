import type { ComparePage } from "../../components/case/BeforeAfter";

/*
 * Before & after comparisons, shared by a project's case study and its homepage feature. A project shows a Before &
 * after button only when its comparison has at least one page with both captures (see hasComparison).
 */

export type Comparison = { project: string; site?: string; pages: ComparePage[] };

const G = "/case/gototherapy";
const desk = (file: string, alt: string, height = 1500) => ({ src: `${G}/${file}.webp`, alt, width: 2400, height });
const phone = (file: string, alt: string) => ({ src: `${G}/${file}.webp`, alt, width: 900, height: 1948 });

/*
 * GoToTherapy, page by page, in the order a visitor meets them. Every "before" is the design on main before the redesign
 * (commit 4941972, 17 Nov 2026), rendered at 1440×900 (phones 390×844) with the redesign's fictional preview profiles, so
 * both sides show the same people. Missing captures show a labelled placeholder.
 *
 * ASSETS NEEDED (redesign side): a full-page capture of the directory (the one here is a single screen, so it shows
 * still), the redesigned therapist profile (desktop and phone, ideally Hannah Wells to match), the homepage on a phone,
 * and Join, Pricing and the account profile once the professional side is redesigned.
 */
export const gototherapyComparison: Comparison = {
  project: "GoToTherapy",
  site: "gototherapy.co.uk",
  pages: [
    {
      id: "home",
      label: "Homepage",
      path: "/",
      before: desk("original-home-full", "The original GoToTherapy homepage, top to bottom: the questionnaire hero, a trust strip, What’s on your mind?, a first session, Near you or from home, Before you start, a band for professionals, questions people ask and the footer", 9213),
      after: desk("home-full", "The redesigned GoToTherapy homepage, top to bottom", 13385),
      mobile: {
        before: phone("original-home-mobile", "The original homepage on a phone: “Tell us what matters. We’ll show you who fits.” with the first question"),
      },
    },
    {
      id: "questionnaire",
      label: "Questionnaire",
      before: desk("original-questionnaire-step2-desktop", "The original questionnaire, question 2 of 6, in a dialog over the homepage: “From talking to someone, I would like practical tools for now.” with four options and Your story so far beside it"),
      after: desk("q-desk-2", "The redesigned questionnaire, question 2 of 6: what you would like from talking to someone"),
    },
    {
      id: "matches",
      label: "Matches",
      before: desk("original-results-matches-desktop", "The original results, at the end of the questionnaire: “5 professionals whose profiles fit what you said”, Your story so far beside cards for Simone Okafor and Sam Rahimi with why each could fit"),
      after: desk("matches-desk", "Meet your matches: five professionals with photographs, prices, formats and Why we matched you"),
      mobile: {
        before: phone("original-results-matches-mobile", "The original results on a phone"),
        after: phone("matches-mob", "Your matches on a phone"),
      },
    },
    {
      id: "find",
      label: "Find a therapist",
      path: "/find-a-therapist",
      before: desk("original-directory-fullpage", "The original directory, top to bottom: “Find a verified therapist in the UK.”, a filter panel, twelve profile cards, browse by issue or town, what verified means, questions and the footer", 9590),
      after: desk("browse-desk", "The redesigned directory: search, filters and profile cards"),
      mobile: {
        before: phone("original-directory-mobile", "The original directory on a phone"),
        after: phone("browse-mob", "The redesigned directory on a phone"),
      },
    },
    {
      id: "profile",
      label: "Therapist profile",
      before: desk("original-profile-fullpage", "The original profile of Hannah Wells, top to bottom: her photograph and checks, Get in touch, practice hours, a map, what clients come to her with, how she works, fees and what was checked", 4225),
      mobile: {
        before: phone("original-profile-mobile", "The original profile of Hannah Wells on a phone"),
      },
    },
    {
      id: "join",
      label: "Join",
      path: "/join",
      note: "Redesign in progress",
      before: desk("original-join-fullpage", "The original Join page: “Apply, send your documents, and a person checks the rest.” in four steps, beside the application form", 4500),
    },
    {
      id: "pricing",
      label: "Pricing",
      path: "/for-professionals/pricing",
      note: "Redesign in progress",
      before: desk("original-pricing-fullpage", "The original pricing page for professionals, top to bottom, opening with “Membership for UK therapists and the professionals who work alongside them.”", 11123),
    },
    {
      id: "account",
      label: "Your profile",
      path: "/account/profile",
      note: "Redesign in progress",
      before: desk("original-account-profile-fullpage", "The original account area, Your profile, signed in as the fictional Hannah Wells: a sidebar of sections beside the profile editor, from photograph and video to practice details", 13175),
    },
  ],
};

const LL = "/case/licklibrary";
const shot = (src: string, alt: string, width = 2400, height = 1500) => ({ src, alt, width, height });

/*
 * LickLibrary, before & after: one page per initiative, each with its phone version. The redesigned checkout is three steps, so its
 * "after" is the first (Plan). The homepage is still a prototype and says so. ASSET NEEDED: a full-page capture of the
 * original homepage (2400 wide, webp) for its "before".
 */
export const licklibraryComparison: Comparison = {
  project: "LickLibrary",
  site: "licklibrary.com",
  pages: [
    {
      id: "checkout",
      label: "Checkout",
      before: shot(`${LL}/checkout-old-desktop-full.webp`, "The original sign-up page, top to bottom: All Access Membership, monthly and annual plan buttons beside a checklist of benefits, an account form, a marketing opt-in, payment methods, card details and Agree and Subscribe", 2880, 4454),
      after: shot(`${LL}/checkout-new-plan.webp`, "The redesigned checkout, Plan step: monthly and annual plans, annual marked as best value"),
      mobile: {
        before: shot(`${LL}/checkout-old-mobile-full.webp`, "The original sign-up page on a phone, top to bottom: plans, benefits, the account form and payment in one long column", 780, 4796),
        after: shot(`${LL}/checkout-new-mobile-plan.webp`, "The redesigned Plan step on a phone: annual and monthly plans stacked, annual marked best value", 780, 1688),
      },
    },
    {
      id: "menu",
      label: "Menu",
      before: shot(`${LL}/mega-menu-before.webp`, "The old desktop navigation: dense columns of text links for guitar lessons", 1527, 956),
      after: shot(`${LL}/live-mega-lessons.webp`, "The redesigned Guitar Lessons mega menu: tabs, featured lessons with artwork, and grouped links"),
      mobile: {
        before: shot(`${LL}/mobile-menu-before.webp`, "The old mobile navigation: stacked, expandable text categories", 852, 1846),
        after: shot(`${LL}/live-mobile-menu.webp`, "The redesigned mobile menu: one level at a time, each area opening its own panel", 900, 1948),
      },
    },
    {
      id: "homepage",
      label: "Homepage",
      note: "Early prototype",
      after: shot(`${LL}/prototype-home-long.webp`, "An early prototype of the redesigned LickLibrary homepage, top to bottom", 1440, 3600),
    },
  ],
};

/** True when at least one page has both its original and its redesign captured. */
export const hasComparison = (c?: Comparison): c is Comparison => !!c?.pages.some((p) => p.before && p.after);
