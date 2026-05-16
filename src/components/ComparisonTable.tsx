import { CheckCircle2, XCircle, MinusCircle } from "lucide-react";

type Rating = "yes" | "no" | "partial";

interface Row {
  feature: string;
  bank: Rating | string;
  torfx: Rating | string;
  ofx: Rating | string;
}

const rows: Row[] = [
  { feature: "Typical markup",             bank: "1.5–3%",          torfx: "0.3–0.5%",      ofx: "0.5–1%" },
  { feature: "Fee on €200k",               bank: "€3,000–€6,000",   torfx: "€600–€1,000",   ofx: "€1,000–€2,000" },
  { feature: "Transfer speed",             bank: "2–5 days",        torfx: "1–2 days",      ofx: "1–3 days" },
  { feature: "FCA regulated",              bank: "yes",             torfx: "yes",           ofx: "yes" },
  { feature: "Dedicated account manager",  bank: "no",              torfx: "yes",           ofx: "yes" },
  { feature: "Rate lock (forward)",        bank: "no",              torfx: "yes",           ofx: "yes" },
  { feature: "Property purchase specialist", bank: "no",            torfx: "yes",           ofx: "partial" },
  { feature: "Mobile app",                 bank: "partial",         torfx: "partial",       ofx: "partial" },
  { feature: "Best for",                   bank: "—",               torfx: "Property buyers", ofx: "> €150k transfers" },
];

function Cell({ value }: { value: Rating | string }) {
  if (value === "yes") return <CheckCircle2 className="w-5 h-5 text-accent-500 mx-auto" />;
  if (value === "no")  return <XCircle className="w-5 h-5 text-red-400 mx-auto" />;
  if (value === "partial") return <MinusCircle className="w-5 h-5 text-yellow-400 mx-auto" />;
  return <span>{value}</span>;
}

export default function ComparisonTable() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="section-heading mb-3 text-center">Bank vs TorFX vs OFX</h2>
        <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-10">
          A side-by-side comparison of the three options for moving your down
          payment to Germany.
        </p>

        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-gray-100 text-gray-700 font-semibold">
                <th className="px-5 py-4 w-1/3">Feature</th>
                <th className="px-5 py-4 text-center text-red-600">Your Bank</th>
                <th className="px-5 py-4 text-center text-emerald-700 bg-emerald-50">TorFX ⭐</th>
                <th className="px-5 py-4 text-center text-indigo-600">OFX</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {rows.map((row) => (
                <tr key={row.feature} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5 font-medium text-gray-800">{row.feature}</td>
                  <td className="px-5 py-3.5 text-center text-gray-700">
                    <Cell value={row.bank} />
                  </td>
                  <td className="px-5 py-3.5 text-center text-gray-700 bg-emerald-50/50">
                    <Cell value={row.torfx} />
                  </td>
                  <td className="px-5 py-3.5 text-center text-gray-700">
                    <Cell value={row.ofx} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <div className="card border-emerald-100">
            <div className="text-emerald-700 font-bold text-lg mb-2">Use TorFX if…</div>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" /> You're buying property in Germany</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" /> You want a dedicated account manager to guide you</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" /> You want to lock in a rate before your Notartermin</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" /> You're transferring €100k or more</li>
            </ul>
          </div>
          <div className="card border-indigo-100">
            <div className="text-indigo-700 font-bold text-lg mb-2">Use OFX if…</div>
            <ul className="space-y-2 text-gray-700 text-sm">
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" /> You prefer a fully digital experience</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" /> You're transferring over €150k and want a second quote</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" /> You want to lock in a rate before your Notartermin</li>
              <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" /> You can negotiate a better rate at high volume</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
