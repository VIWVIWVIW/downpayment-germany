import { ArrowDown, ShieldCheck, TrendingDown, Clock } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 text-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
          <TrendingDown className="w-4 h-4 text-accent-400" />
          Most expats overpay by €3,000–€8,000. You don't have to.
        </div>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
          Transfer Your Down Payment to Germany{" "}
          <span className="text-accent-400">Without Losing Thousands</span> in Bank Fees
        </h1>

        <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
          Buying property in Germany means moving €100k–€300k from abroad. Your bank
          silently takes 1.5–3% of that. This guide shows you how to keep it.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
          <a href="#calculator" className="btn-primary text-lg">
            Calculate My Savings
            <ArrowDown className="w-5 h-5" />
          </a>
          <a
            href="https://german-mortgage.de"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary text-lg"
          >
            Get My Mortgage →
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
          {[
            { icon: TrendingDown, label: "Average saving", value: "€5,400" },
            { icon: Clock,        label: "Setup time",    value: "10 min" },
            { icon: ShieldCheck,  label: "FCA regulated", value: "Both providers" },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-white/10 border border-white/20 rounded-xl p-4">
              <Icon className="w-6 h-6 text-accent-400 mx-auto mb-2" />
              <div className="text-2xl font-bold">{value}</div>
              <div className="text-blue-200 text-sm">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
