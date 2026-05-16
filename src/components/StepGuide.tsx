import { ArrowRight } from "lucide-react";

const torfxSteps = [
  {
    n: "1",
    title: "Register with TorFX",
    body: "Sign up at torfx.com or call their UK dealing desk directly. Within one business day, you'll be assigned a dedicated account manager who specialises in expat property purchases.",
  },
  {
    n: "2",
    title: "Verify your identity",
    body: "Your account manager guides you through ID verification. For large transfers (> €50k), prepare your passport, proof of address, and a source-of-funds document (bank statement or sale proceeds letter).",
  },
  {
    n: "3",
    title: "Discuss a forward contract",
    body: "If your Notartermin (notary appointment) is 2–8 weeks away, ask about a forward contract. You lock today's rate for a future date — eliminating exchange-rate risk between now and closing.",
  },
  {
    n: "4",
    title: "Book the transfer",
    body: "Your account manager confirms the amount, rate, and destination IBAN. For amounts over €100k, calling in rather than booking online often gets you a better rate.",
  },
  {
    n: "5",
    title: "Fund the trade",
    body: "Wire from your home bank to TorFX's segregated client account using the reference they provide. Once received, TorFX releases EUR to your German Girokonto — typically within 1–2 business days.",
  },
];

const ofxSteps = [
  {
    n: "1",
    title: "Register at OFX",
    body: "Create an account at ofx.com. For transfers above €100k, call their dealing desk directly — you'll often get a better rate than the online quote.",
  },
  {
    n: "2",
    title: "Complete identity verification",
    body: "OFX is regulated and will verify your identity. Have your passport and a recent utility bill or bank statement ready. For large transfers, prepare a source-of-funds letter.",
  },
  {
    n: "3",
    title: "Request a rate & consider a forward contract",
    body: "If your Notartermin (notary appointment) is 2–6 weeks away, ask OFX about a forward contract: you lock today's rate for a future transfer date. This removes exchange-rate risk between now and closing.",
  },
  {
    n: "4",
    title: "Book the transfer",
    body: "Confirm the amount, rate, and destination IBAN. OFX will give you a dealing reference number.",
  },
  {
    n: "5",
    title: "Fund the trade",
    body: "Wire the originating currency from your bank to OFX. Once received, they release EUR to your German account — typically 1–3 business days.",
  },
];

function Steps({ steps }: { steps: typeof wiseSteps }) {
  return (
    <ol className="space-y-6">
      {steps.map((s) => (
        <li key={s.n} className="flex gap-4">
          <div className="flex-shrink-0 w-9 h-9 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center text-sm">
            {s.n}
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-1">{s.title}</h4>
            <p className="text-gray-600 text-sm leading-relaxed">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function StepGuide() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="section-heading mb-3 text-center">Step-by-Step Transfer Guides</h2>
        <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-12">
          Follow these steps to move your down payment safely and cheaply. Both
          providers are FCA-regulated with billions transferred annually.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="card border-emerald-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold text-emerald-700">TorFX</h3>
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Recommended for property</span>
              </div>
              <a
                href="https://www.torfx.com"
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center gap-1 text-sm text-white bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 rounded-lg font-medium transition-colors"
              >
                Get a quote <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <Steps steps={torfxSteps} />
          </div>

          <div className="card border-indigo-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-indigo-700">OFX</h3>
              <a
                href="https://www.ofx.com/en-gb/register/"
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center gap-1 text-sm text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 rounded-lg font-medium transition-colors"
              >
                Open account <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <Steps steps={ofxSteps} />
          </div>
        </div>

        {/* Pro tips */}
        <div className="mt-10 bg-brand-50 border border-brand-100 rounded-xl p-6">
          <h3 className="font-bold text-brand-900 mb-4 text-lg">Pro Tips from Expat Buyers</h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex gap-2">
              <span className="text-brand-500 font-bold">→</span>
              <span><strong>Set up your German bank account (Girokonto) first.</strong> You need the IBAN before you can send money. N26, Deutsche Bank, and Commerzbank all offer accounts for expats — allow 1–2 weeks.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-brand-500 font-bold">→</span>
              <span><strong>Transfer 2–3 weeks before your Notartermin.</strong> Notaries won't proceed without full funds confirmed in your account. Don't cut it close.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-brand-500 font-bold">→</span>
              <span><strong>Keep a record of every transfer.</strong> Your German tax advisor will need proof of origin for all incoming funds over €10,000 (EU anti-money-laundering rules).</span>
            </li>
            <li className="flex gap-2">
              <span className="text-brand-500 font-bold">→</span>
              <span><strong>Don't transfer in one single tranche if rates are volatile.</strong> Split into 2–3 transfers over a week to average your rate (called DCA — dollar-cost averaging).</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
