import Image from "next/image";

export default function SecondContentSection() {
  return (
    <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-[#c8a44a]/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content side */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="section-divider" />
              <span
                className="text-[#c8a44a] text-xs font-bold uppercase tracking-widest"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Michigan&apos;s Finest
              </span>
            </div>

            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Your Trusted{" "}
              <span className="text-gradient-gold">Window Tinting Service</span>{" "}
              in Michigan
            </h2>

            <div
              className="space-y-5 text-gray-300 text-base leading-relaxed"
              style={{ fontFamily: "var(--font-open-sans)" }}
            >
              <p>
                When it comes to finding a reliable and results-driven{" "}
                <a
                  href="https://sites.google.com/view/prestige-protection-films/home"
                  rel="dofollow"
                  className="text-[#c8a44a] font-semibold hover:underline"
                >
                  window tinting service in Michigan
                </a>
                , Prestige Protective Films stands in a category of its own. We combine precision installation techniques with the highest-grade ceramic and carbon-based window films on the market. Our window tinting not only enhances the aesthetics of your vehicle but also provides measurable improvements in heat rejection, UV protection, and glare reduction. We offer options at various transparency levels to meet Michigan&apos;s legal tinting requirements while maximizing your comfort and privacy on the road.
              </p>
              <p>
                Unlike conventional tinting services that prioritize speed over quality, our technicians take the time to properly prepare every surface, ensuring a bubble-free, edge-to-edge finish that lasts for years without peeling, fading, or discoloration. We stand behind every installation with a workmanship guarantee and are proud to be the go-to destination for window tinting across Waterford Township, Pontiac, West Bloomfield, Auburn Hills, and surrounding communities. Whether you drive a sedan, SUV, truck, or luxury vehicle, we have the perfect tinting solution ready for you.
              </p>
            </div>

            {/* Benefits list */}
            <ul className="mt-8 space-y-3">
              {[
                "Reduces up to 99% of harmful UV rays",
                "Significantly lowers interior heat build-up",
                "Enhances privacy and security",
                "Protects upholstery from fading and cracking",
                "Compliant with Michigan state tinting laws",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-300 text-sm">
                  <svg className="w-5 h-5 text-[#c8a44a] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span style={{ fontFamily: "var(--font-open-sans)" }}>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex gap-4">
              <a href="#contact" className="btn-gold">
                Book Appointment
              </a>
              <a href="tel:2482308858" className="btn-outline-gold">
                Call Us
              </a>
            </div>
          </div>

          {/* Image side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-[#c8a44a]/20">
              <Image
                src="https://lh3.googleusercontent.com/p/AF1QipOCJc68DgCjHnXx_4N55pKQPlumjTUuLyZheilF=w400-h266-k-no"
                alt="Window Tinting Service Michigan - Prestige Protective Films"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
                unoptimized
              />

              {/* Overlay stat */}
              <div className="absolute top-6 right-6 bg-[#0a0a0a]/90 border border-[#c8a44a]/30 rounded-xl px-5 py-4 text-center">
                <div
                  className="text-3xl font-black text-gradient-gold"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  99%
                </div>
                <div className="text-gray-300 text-xs uppercase tracking-wider mt-1">
                  UV Blocked
                </div>
              </div>
            </div>

            {/* Corner accents */}
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t-4 border-l-4 border-[#c8a44a]/40 rounded-tl-2xl pointer-events-none hidden lg:block" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-4 border-r-4 border-[#c8a44a]/40 rounded-br-2xl pointer-events-none hidden lg:block" />
          </div>
        </div>
      </div>
    </section>
  );
}
