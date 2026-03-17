export default function CTASection1() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://lh3.googleusercontent.com/p/AF1QipNgebDX8zG9xbFhmUFLyUazJebVQneS2_R1agl7=s1360-w1360-h1020-rw')",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#0a0a0a]/85" />
      {/* Gold gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 via-transparent to-[#0a0a0a]/80" />

      {/* Top gold line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c8a44a] to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c8a44a] to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="section-divider" />
          <span
            className="text-[#c8a44a] text-xs font-bold uppercase tracking-widest"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Ready to Protect Your Vehicle?
          </span>
          <div className="section-divider" />
        </div>

        <h2
          className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          Schedule Your{" "}
          <span className="text-gradient-gold">Free Consultation</span> Today
        </h2>

        <p
          className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto leading-relaxed"
          style={{ fontFamily: "var(--font-open-sans)" }}
        >
          Don&apos;t let road damage, UV rays, or the elements diminish your vehicle&apos;s value and beauty. Our automotive protection specialists are standing by to help you find the perfect solution. Contact us today and experience the Prestige difference.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <a href="#contact" className="btn-gold text-base px-12 py-4">
            Contact Us Now
          </a>
          <a href="tel:2482308858" className="btn-outline-gold text-base px-12 py-4">
            (248) 230-8858
          </a>
        </div>
      </div>
    </section>
  );
}
