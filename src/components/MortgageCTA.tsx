import { ArrowRight, Star } from "lucide-react";

export default function MortgageCTA() {
  return (
    <section className="py-20 px-4 bg-brand-900 text-white">
      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-1.5 mb-6">
          {[1,2,3,4,5].map(n => <Star key={n} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
        </div>

        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Secure Your German Mortgage?
        </h2>
        <p className="text-xl text-blue-200 mb-4 max-w-xl mx-auto">
          You've sorted the down payment transfer. Now get the best mortgage rate
          across 400+ German banks — free, in English, in 24 hours.
        </p>
        <p className="text-sm text-blue-300 mb-10">
          German Mortgage is an independent §34i GewO broker serving expats, Blue Card holders,
          freelancers, and EU citizens buying property in Germany.
        </p>

        <a
          href="https://german-mortgage.de"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white font-bold px-8 py-4 rounded-xl text-lg transition-colors shadow-lg"
        >
          Get My Free Mortgage Rate
          <ArrowRight className="w-5 h-5" />
        </a>

        <p className="text-blue-300 text-sm mt-5">
          100% free for borrowers · No hidden fees · English-speaking advisor
        </p>
      </div>
    </section>
  );
}
