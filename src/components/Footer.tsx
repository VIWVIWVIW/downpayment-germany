export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 px-4">
      <div className="max-w-4xl mx-auto text-sm">
        <div className="flex flex-col md:flex-row justify-between gap-6 mb-8">
          <div>
            <div className="text-white font-bold mb-2">German Property FX</div>
            <p className="max-w-xs text-gray-400 text-xs leading-relaxed">
              A guide to transferring your down payment to Germany without losing
              money to bank fees. Part of the{" "}
              <a href="https://german-mortgage.de" className="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">
                german-mortgage.de
              </a>{" "}
              expat property ecosystem.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="text-white font-semibold text-xs uppercase tracking-wide mb-1">Links</div>
            <a href="https://german-mortgage.de" className="hover:text-white transition-colors text-xs" target="_blank" rel="noopener noreferrer">German Mortgage Guide</a>
            <a href="https://www.torfx.com" className="hover:text-white transition-colors text-xs" target="_blank" rel="noopener noreferrer sponsored">Get a TorFX Quote</a>
            <a href="https://www.ofx.com/en-gb/register/" className="hover:text-white transition-colors text-xs" target="_blank" rel="noopener noreferrer sponsored">Open OFX Account</a>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-6 text-xs text-gray-500 space-y-2">
          <p>
            This site contains affiliate links to TorFX and OFX. We may earn a commission if you open an account — at no extra cost to you. This does not affect our recommendations.
          </p>
          <p>
            Exchange rate estimates are indicative only. Rates fluctuate daily. Always verify current rates directly with the provider before transferring.
          </p>
          <p>© {new Date().getFullYear()} German Property FX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
