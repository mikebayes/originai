import type { Metadata } from "next";
import HomeHero from "@/components/HomeHero";
import HomeWorkLoop from "@/components/HomeWorkLoop";
import HomeOutcomes from "@/components/HomeOutcomes";
import HomeAtWork from "@/components/HomeAtWork";
import HomeHowWeWork from "@/components/HomeHowWeWork";
import HomeOfferings from "@/components/HomeOfferings";
import HomeIndustries from "@/components/HomeIndustries";
import Proof from "@/components/Proof";
import HomeAbout from "@/components/HomeAbout";
import FinalCTA from "@/components/FinalCTA";

/**
 * Homepage, website-v2 (Stage 1).
 *
 * Nine sections, per docs/website-v2/01-website-strategy.md, plus the
 * how we work overview added under the hero:
 *
 *   1 HomeHero        preserved design, approved v2 messaging
 *     HomeWorkLoop    how we work in one screen: a line into a loop
 *   2 HomeOutcomes    business outcomes (replaces HomeIntro)
 *   3 HomeAtWork      PLACEHOLDER until the AI at Work workshop
 *   4 HomeHowWeWork   PLACEHOLDER until the How We Work workshop
 *   5 HomeOfferings   AI Business Solutions and AI Training
 *                     (replaces HomeServices)
 *   6 HomeIndustries  three industries, placeholder imagery
 *   7 Proof           preserved
 *   8 HomeAbout       preserved
 *   9 FinalCTA        rewritten copy, same panel, plus the footer
 *
 * HomeIntro, HomeServices and HomeBeliefs are no longer rendered. The
 * files remain in components/ for reference.
 *
 * METADATA: the title and description below are still the pre-v2
 * values. Revised wording has been proposed and is awaiting approval.
 * Do not change them without sign-off, and log any change in the SEO
 * change log in docs/website-v2/03-development-roadmap.md. Historical
 * note: this page has carried most of the site's organic clicks and
 * ranked for Winnipeg AI consulting and custom AI software terms.
 * That history informs the wording but does not veto approved
 * positioning changes.
 *
 * H1: "Grow your business with the team you have." (approved by Mike,
 * 2026-12-12). The previous H1, "We build the AI your business runs
 * on.", is now the brand line in the footer.
 */

export const metadata: Metadata = {
  title: "AI Consulting & Custom AI Software in Winnipeg | Origin AI",
  description:
    "Origin AI is a Canadian AI consulting firm in Winnipeg. We build custom AI software, lead AI strategy, and run AI systems for businesses across Canada.",
  alternates: {
    canonical: "https://www.originai.ca",
  },
};

export default function HomePage() {
  return (
    <main className="home-v2">
      <HomeHero />
      <HomeWorkLoop />
      <HomeOutcomes />
      <HomeAtWork />
      <HomeHowWeWork />
      <HomeOfferings />
      <HomeIndustries />
      <Proof />
      <HomeAbout />
      <FinalCTA />
    </main>
  );
}
