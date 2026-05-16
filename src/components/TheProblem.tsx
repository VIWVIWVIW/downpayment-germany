import { AlertTriangle, Eye, EyeOff } from "lucide-react";

const examples = [
  {
    bank: "Barclays (UK)",
    rate: "2.2%",
    on200k: "€4,400",
    on300k: "€6,600",
  },
  {
    bank: "HSBC (UK)",
    rate: "1.8%",
    on200k: "€3,600",
    on300k: "€5,400",
  },
  {
    bank: "Chase (US)",
    rate: "2.5%",
    on200k: "€5,000",
    on300k: "€7,500",
  },
  {
    bank: "Commonwealth Bank (AU)",
    rate: "2.0%",
    on200k: "€4,000",
    on300k: "€6,000",
  },
];

export default function TheProblem() {
  return (
    <section className="py-20 px-4 bg-red-50">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="w-7 h-7 text-red-500 flex-shrink-0" />
          <span className="text-red-600 font-semibold uppercase tracking-wide text-sm">
            The hidden cost nobody mentions
          </span>
        </div>

        <h2 className="section-heading mb-4">
          Your Bank Takes a Silent Cut of Your Down Payment
        </h2>
        <p className="text-lg text-gray-600 mb-10 max-w-2xl">
          Banks don't advertise their exchange rate markup. It's buried in the
          difference between the mid-market rate and what you actually receive.
          On a property purchase, that margin costs you thousands.
        </p>

        <div className="overflow-x-auto rounded-xl border border-red-100 shadow-sm mb-8">
          <table className="w-full text-left">
            <thead className="bg-red-100 text-red-700 text-sm font-semibold">
              <tr>
                <th className="px-5 py-4">Bank</th>
                <th className="px-5 py-4">Typical markup</th>
                <th className="px-5 py-4">Fee on €200k transfer</th>
                <th className="px-5 py-4">Fee on €300k transfer</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-red-50">
              {examples.map((row) => (
                <tr key={row.bank} className="hover:bg-red-50 transition-colors">
                  <td className="px-5 py-4 font-medium">{row.bank}</td>
                  <td className="px-5 py-4 highlight-red">{row.rate}</td>
                  <td className="px-5 py-4 highlight-red">{row.on200k}</td>
                  <td className="px-5 py-4 highlight-red">{row.on300k}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="card border-red-100">
            <div className="flex items-start gap-3">
              <EyeOff className="w-5 h-5 text-red-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Why it's invisible</h3>
                <p className="text-gray-600 text-sm">
                  Banks show you the exchange rate but not the spread. The real
                  mid-market rate (what Reuters and Bloomberg report) is always better
                  than what your bank offers. The gap is pure profit for them.
                </p>
              </div>
            </div>
          </div>
          <div className="card border-red-100">
            <div className="flex items-start gap-3">
              <Eye className="w-5 h-5 text-brand-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">How to check your bank</h3>
                <p className="text-gray-600 text-sm">
                  Look up the current mid-market rate on{" "}
                  <a href="https://wise.com/gb/currency-converter/" className="text-brand-600 underline" target="_blank" rel="noopener noreferrer">
                    Wise's rate checker
                  </a>
                  , then compare it to what your bank quotes. The difference is their
                  hidden fee — on €200k it's usually €3,000–€6,000.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
