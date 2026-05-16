import { useState, useMemo } from "react";
import { Calculator, ArrowRight } from "lucide-react";

const PROVIDERS = {
  bank:  { label: "Your Bank",  rate: 0.022, color: "bg-red-100 text-red-700 border-red-200" },
  torfx: { label: "TorFX",     rate: 0.004, color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
  ofx:   { label: "OFX",       rate: 0.008, color: "bg-indigo-100 text-indigo-700 border-indigo-200" },
};

const PRESETS = [100_000, 150_000, 200_000, 250_000, 300_000];

function fmt(n: number) {
  return "€" + Math.round(n).toLocaleString("de-DE");
}

export default function SavingsCalculator() {
  const [amount, setAmount] = useState(200_000);
  const [custom, setCustom] = useState("");

  const effectiveAmount = custom ? parseFloat(custom.replace(/[^0-9.]/g, "")) || amount : amount;

  const costs = useMemo(() => ({
    bank:  effectiveAmount * PROVIDERS.bank.rate,
    torfx: effectiveAmount * PROVIDERS.torfx.rate,
    ofx:   effectiveAmount * PROVIDERS.ofx.rate,
  }), [effectiveAmount]);

  const bestSaving = costs.bank - Math.min(costs.torfx, costs.ofx);

  return (
    <section id="calculator" className="py-20 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <Calculator className="w-7 h-7 text-brand-600" />
          <span className="text-brand-600 font-semibold uppercase tracking-wide text-sm">
            Savings calculator
          </span>
        </div>

        <h2 className="section-heading mb-3">How Much Could You Save?</h2>
        <p className="text-lg text-gray-600 mb-10">
          Enter your transfer amount to see the difference between your bank and
          the best FX providers.
        </p>

        {/* Preset buttons */}
        <div className="flex flex-wrap gap-2 mb-4">
          {PRESETS.map((p) => (
            <button
              key={p}
              onClick={() => { setAmount(p); setCustom(""); }}
              className={`px-4 py-2 rounded-lg border font-medium text-sm transition-colors ${
                effectiveAmount === p && !custom
                  ? "bg-brand-600 text-white border-brand-600"
                  : "bg-white text-gray-700 border-gray-200 hover:border-brand-400"
              }`}
            >
              {fmt(p)}
            </button>
          ))}
        </div>

        {/* Custom input */}
        <div className="relative mb-10">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold">€</span>
          <input
            type="text"
            placeholder="Or enter your own amount…"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-400 text-lg"
          />
        </div>

        {/* Results grid */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {(Object.entries(PROVIDERS) as [keyof typeof costs, typeof PROVIDERS.bank][]).map(([key, p]) => (
            <div key={key} className={`rounded-xl border p-5 ${p.color}`}>
              <div className="font-bold text-lg mb-1">{p.label}</div>
              <div className="text-3xl font-extrabold mb-1">{fmt(costs[key])}</div>
              <div className="text-sm opacity-80">fee on {fmt(effectiveAmount)}</div>
              <div className="text-xs mt-2 opacity-70">{(p.rate * 100).toFixed(1)}% markup (typical)</div>
            </div>
          ))}
        </div>

        {/* Savings highlight */}
        <div className="bg-accent-500 text-white rounded-2xl p-6 text-center">
          <div className="text-lg font-semibold mb-1">By using TorFX or OFX instead of your bank, you keep</div>
          <div className="text-5xl font-extrabold mb-2">{fmt(bestSaving)}</div>
          <div className="text-accent-100">That's money you can put toward furnishing your new home.</div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-5">
            <a
              href="https://www.torfx.com"
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center gap-2 bg-white text-accent-700 font-semibold px-5 py-2.5 rounded-lg hover:bg-accent-50 transition-colors"
            >
              Get TorFX Quote <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="https://www.ofx.com/en-gb/register/"
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center gap-2 bg-white/20 text-white border border-white/30 font-semibold px-5 py-2.5 rounded-lg hover:bg-white/30 transition-colors"
            >
              Open OFX <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-4 text-center">
          Estimates based on typical bank markup of 2.2% and TorFX/OFX typical rates. Actual rates vary.
          This page contains affiliate links — we may earn a commission at no extra cost to you.
        </p>
      </div>
    </section>
  );
}
