import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Can I transfer directly to the German notary's escrow account?",
    a: "In Germany, the notary (Notar) does not hold purchase funds in an escrow account the way UK/US solicitors do. You transfer the purchase price directly to the seller's bank account on the day specified in the Kaufvertrag. Your German bank account simply needs to have sufficient funds by that date. Transfer to your own German IBAN first.",
  },
  {
    q: "What's the difference between SEPA and SWIFT?",
    a: "SEPA (Single Euro Payments Area) is the system for euro transfers within Europe — fast (usually same or next business day) and cheap or free. If you're converting GBP or USD to EUR, Wise and OFX handle the currency conversion first, then send via SEPA to your German IBAN. SWIFT is the international system for cross-currency transfers and is what your regular bank uses — it's slower and more expensive.",
  },
  {
    q: "Do I need to declare a large transfer to German tax authorities?",
    a: "Under EU anti-money-laundering rules, German banks must report cash deposits or incoming wire transfers above €10,000. This isn't a tax — it's just a reporting obligation. You'll need to show the source of funds (e.g. a bank statement, sale of shares, or savings account). Keep documentation ready. Your German tax advisor (Steuerberater) can guide you.",
  },
  {
    q: "How long does the transfer take?",
    a: "With Wise: typically 1–2 business days once you've funded the transfer. With OFX: 1–3 business days. Via regular bank: 2–5 business days, sometimes longer if compliance holds apply. Plan for the worst case — don't assume same-day.",
  },
  {
    q: "Is my money safe with Wise or OFX?",
    a: "Both are regulated financial institutions. Wise is authorised by the FCA (UK) and holds client funds in safeguarded accounts (separate from its own operating funds) at major banks including Barclays and JPMorgan. OFX is regulated in multiple jurisdictions including the FCA and ASIC. Neither is a bank, so there's no deposit protection scheme (FSCS in the UK), but safeguarding rules provide strong protection.",
  },
  {
    q: "What documents will Wise or OFX ask for?",
    a: "For both: government-issued ID (passport), proof of address (bank statement or utility bill, < 3 months old). For large transfers (typically > €50k with Wise, > €100k with OFX): source-of-funds documentation — a bank statement showing the savings, or proof of a property sale, inheritance, or share liquidation. Prepare this before you start to avoid delays.",
  },
  {
    q: "Can I use OFX's forward contract to lock a rate before my Notartermin?",
    a: "Yes. A forward contract lets you fix today's exchange rate for a transfer you'll make in the future (up to 12 months). You pay a small deposit (usually 5–10% of the trade), then the remainder when you complete the transfer on the agreed date. This eliminates exchange-rate risk between now and when your German purchase closes — useful if you're signing a reservation agreement months ahead of the Notartermin.",
  },
  {
    q: "Do I need a German bank account before I can receive the funds?",
    a: "Yes — you need a German IBAN to receive the money in Germany. Open a Girokonto with N26, Deutsche Bank, Commerzbank, or ING before you plan your transfer. Allow 1–2 weeks for the account to be set up and the IBAN to be confirmed. Some expats also use a Wise multi-currency account as an intermediate holding account.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="section-heading mb-3 text-center">Frequently Asked Questions</h2>
        <p className="text-lg text-gray-600 text-center mb-12">
          Everything expat buyers ask about moving their down payment to Germany.
        </p>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 hover:bg-gray-50 transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="font-semibold text-gray-900">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5 transition-transform ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
