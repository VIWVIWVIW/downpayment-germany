export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="/" className="font-bold text-brand-700 text-lg">
          German Property FX
        </a>
        <div className="flex items-center gap-4">
          <a href="#calculator" className="text-sm text-gray-600 hover:text-brand-600 font-medium hidden sm:inline">
            Calculator
          </a>
          <a
            href="https://german-mortgage.de"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm py-2 px-4"
          >
            Get a Mortgage →
          </a>
        </div>
      </div>
    </nav>
  );
}
