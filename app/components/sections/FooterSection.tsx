export default function FooterSection() {
  return (
    <footer className="py-10 px-6 bg-[#050505] border-t border-[#c9a84c11]">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.4em] uppercase text-[#8a8a8a]">
          Built with conviction. Dubai, 2026.
        </span>
        <a
          href="https://krexa.xyz"
          target="_blank"
          rel="noopener noreferrer"
          className="font-[family-name:var(--font-cinzel)] text-[10px] tracking-[0.3em] uppercase text-[#8a8a8a] hover:text-[#c9a84c] transition-colors duration-300"
        >
          Krexa ↗
        </a>
      </div>
    </footer>
  );
}
