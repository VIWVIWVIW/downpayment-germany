import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TheProblem from "@/components/TheProblem";
import SavingsCalculator from "@/components/SavingsCalculator";
import ComparisonTable from "@/components/ComparisonTable";
import StepGuide from "@/components/StepGuide";
import FAQ from "@/components/FAQ";
import MortgageCTA from "@/components/MortgageCTA";
import Footer from "@/components/Footer";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can I transfer directly to the German notary's escrow account?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In Germany, the notary does not hold purchase funds in escrow. You transfer the purchase price directly to the seller's bank account. Transfer to your own German IBAN first, then pay from there on the agreed date."
      }
    },
    {
      "@type": "Question",
      "name": "How much can I save by using Wise or OFX instead of my bank?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "On a typical €200,000 down payment transfer, most banks charge 1.5–3% in hidden exchange rate markup — that's €3,000–€6,000. Wise charges 0.4–0.8% and OFX 0.5–1%, saving you €2,000–€5,000 on the same transfer."
      }
    },
    {
      "@type": "Question",
      "name": "How long does an international transfer to Germany take?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "With Wise: typically 1–2 business days. With OFX: 1–3 business days. Via regular bank: 2–5 business days. Plan for the worst case and transfer at least 2 weeks before your Notartermin."
      }
    },
    {
      "@type": "Question",
      "name": "Is my money safe with Wise or OFX?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Both are FCA-regulated financial institutions. Wise safeguards client funds in accounts at major banks separate from its own operating funds. OFX is regulated by the FCA (UK), ASIC (Australia), and other authorities. Both have processed billions in transfers."
      }
    }
  ]
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "How to Transfer Your Down Payment to Germany: Save €3,000–€8,000 on FX Fees",
  "description": "A complete guide for expats moving a property down payment to Germany. Compare Wise vs OFX vs your bank, use our savings calculator, and follow step-by-step transfer guides.",
  "author": {
    "@type": "Person",
    "name": "Vinzenz Weidner",
    "url": "https://german-mortgage.de/about"
  },
  "publisher": {
    "@type": "Organization",
    "name": "German Property FX",
    "url": "https://germanpropertyfx.com"
  },
  "datePublished": "2026-05-14",
  "dateModified": "2026-05-14"
};

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Transfer Your Down Payment to Germany | Save Up to €8,000 on FX Fees</title>
        <meta
          name="description"
          content="How to transfer your property down payment to Germany without losing thousands in bank fees. Compare Wise vs OFX vs your bank — interactive calculator + step-by-step guide."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://germanpropertyfx.com/" />

        {/* Open Graph */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Transfer Your Down Payment to Germany — Save Up to €8,000" />
        <meta property="og:description" content="Most expats overpay by €3,000–€8,000 on currency exchange when buying property in Germany. Here's how to avoid it." />
        <meta property="og:url" content="https://germanpropertyfx.com/" />

        {/* Structured data */}
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      </Helmet>

      <Navbar />
      <main>
        <Hero />
        <TheProblem />
        <SavingsCalculator />
        <ComparisonTable />
        <StepGuide />
        <FAQ />
        <MortgageCTA />
      </main>
      <Footer />
    </>
  );
}
