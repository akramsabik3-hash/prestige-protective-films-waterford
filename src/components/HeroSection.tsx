export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background video overlay + dark bg */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#111111] to-[#0a0a0a]" />

      {/* Animated gold accent lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c8a44a] to-transparent opacity-60" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c8a44a] to-transparent opacity-30" />
        <div className="absolute top-1/4 -left-40 w-96 h-96 rounded-full bg-[#c8a44a]/5 blur-3xl" />
        <div className="absolute bottom-1/4 -right-40 w-96 h-96 rounded-full bg-[#c8a44a]/5 blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(#c8a44a 1px, transparent 1px), linear-gradient(90deg, #c8a44a 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center pt-28 pb-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-[#c8a44a]/10 border border-[#c8a44a]/30 text-[#c8a44a] text-xs font-bold uppercase tracking-widest px-5 py-2 rounded-full mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[#c8a44a] animate-pulse" />
          Michigan&apos;s Premier Automotive Protection Specialists
        </div>

        {/* H1 */}
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Premium Window Tinting &amp;{" "}
          <span className="text-gradient-gold">Paint Protection</span>{" "}
          Services in Michigan
        </h1>

        {/* Subheading */}
        <p
          className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mb-8 leading-relaxed"
          style={{ fontFamily: "var(--font-open-sans)" }}
        >
          At{" "}
          <a
            href="https://prestigeprotectivefilm.com/"
            rel="dofollow"
            className="text-[#c8a44a] font-semibold hover:underline"
          >
            Prestige Protective Films
          </a>
          , we deliver world-class automotive protection solutions — from professional window tinting and ceramic coatings to paint protection film and vinyl wraps. Our certified technicians use only premium materials to ensure your vehicle looks flawless and stays protected for years to come.
        </p>

        {/* Stats row */}
        <div className="flex flex-wrap justify-center gap-8 mb-10">
          {[
            { value: "500+", label: "Vehicles Served" },
            { value: "10+", label: "Years Experience" },
            { value: "5★", label: "Rated Service" },
            { value: "100%", label: "Satisfaction" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-2xl md:text-3xl font-black text-gradient-gold"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {stat.value}
              </div>
              <div className="text-gray-400 text-xs uppercase tracking-widest mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#contact" className="btn-gold text-base px-10 py-4">
            Contact Us Now
          </a>
          <a href="tel:2482308858" className="btn-outline-gold text-base px-10 py-4">
            (248) 230-8858
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-gray-500 text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#c8a44a] to-transparent animate-bounce" />
        </div>
      </div>
    </section>
  );
}
