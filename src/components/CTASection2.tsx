export default function CTASection2() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background — logo image with strong dark overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://prestigeprotectivefilm.com/wp-content/uploads/al_opt_content/IMAGE/prestigeprotectivefilm.com/wp-content/uploads/2024/04/prestige-protective-films-logo-edited.png.bv_resized_desktop.png.bv.webp?bv_host=prestigeprotectivefilm.com')",
        }}
      />
      <div className="absolute inset-0 bg-[#0a0a0a]/93" />

      {/* Animated gold radials */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#c8a44a]/8" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-[#c8a44a]/10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] rounded-full border border-[#c8a44a]/15" />
      </div>

      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c8a44a] to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c8a44a] to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="section-divider" />
          <span
            className="text-[#c8a44a] text-xs font-bold uppercase tracking-widest"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Get Started Today
          </span>
          <div className="section-divider" />
        </div>

        <h2
          className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Protect Your Vehicle&apos;s{" "}
          <span className="text-gradient-gold">Value &amp; Beauty</span> Now
        </h2>

        <p
          className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto leading-relaxed"
          style={{ fontFamily: "var(--font-open-sans)" }}
        >
          Join hundreds of satisfied Michigan drivers who trust Prestige Protective Films to keep their vehicles looking showroom-perfect and protected from every challenge the road throws at them. Call today or visit us in Waterford Township.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <a href="tel:2482308858" className="btn-gold text-base px-12 py-4">
            Call (248) 230-8858
          </a>
          <a href="#contact" className="btn-outline-gold text-base px-12 py-4">
            Get Free Quote
          </a>
        </div>

        {/* Address */}
        <div className="inline-flex items-center gap-2 text-gray-400 text-sm">
          <svg className="w-4 h-4 text-[#c8a44a]" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          2489 Elizabeth Lake Rd Unit 100, Waterford Township, MI 48328
        </div>
      </div>
    </section>
  );
}
