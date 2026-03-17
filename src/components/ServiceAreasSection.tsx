const areas = [
  "Waterford, MI",
  "Pontiac, MI",
  "Sylvan Lake, MI",
  "Keego Harbor, MI",
  "Orchard Lake, MI",
  "Commerce, MI",
  "Lake Angelus, MI",
  "West Bloomfield, MI",
  "White Lake, MI",
  "Clarkston, MI",
  "Auburn Hills, MI",
  "Birmingham, MI",
  "Troy, MI",
];

export default function ServiceAreasSection() {
  return (
    <section
      id="service-areas"
      className="py-24 bg-[#0f0f0f] relative overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#c8a44a 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider" />
            <span
              className="text-[#c8a44a] text-xs font-bold uppercase tracking-widest"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Coverage Map
            </span>
            <div className="section-divider" />
          </div>
          <h2
            className="text-3xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Areas We{" "}
            <span className="text-gradient-gold">Proudly Serve</span>
          </h2>
          <p
            className="text-gray-400 max-w-2xl mx-auto text-base"
            style={{ fontFamily: "var(--font-open-sans)" }}
          >
            We proudly provide professional automotive protection services throughout Southeast Michigan. If you don&apos;t see your city listed, call us — we likely service your area too.
          </p>
        </div>

        {/* Areas grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-12">
          {areas.map((area) => (
            <div
              key={area}
              className="group bg-[#1a1a1a] border border-[#c8a44a]/15 rounded-xl px-4 py-4 flex items-center gap-3 hover:border-[#c8a44a]/50 hover:bg-[#c8a44a]/5 transition-all duration-200"
            >
              <div className="w-2 h-2 rounded-full bg-[#c8a44a] flex-shrink-0 group-hover:scale-125 transition-transform" />
              <span
                className="text-gray-300 text-sm font-semibold group-hover:text-white transition-colors"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {area}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="bg-[#1a1a1a] border border-[#c8a44a]/20 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#c8a44a]/10 rounded-xl flex items-center justify-center flex-shrink-0 text-[#c8a44a]">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h3
                className="text-white font-bold text-lg mb-1"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Not Sure If We Service Your Area?
              </h3>
              <p className="text-gray-400 text-sm" style={{ fontFamily: "var(--font-open-sans)" }}>
                Give us a call and we&apos;ll let you know! We&apos;re conveniently located in Waterford Township and serve a wide radius across Oakland County and beyond.
              </p>
            </div>
          </div>
          <a href="tel:2482308858" className="btn-gold whitespace-nowrap flex-shrink-0">
            (248) 230-8858
          </a>
        </div>
      </div>
    </section>
  );
}
