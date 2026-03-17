import Image from "next/image";

const services = [
  {
    title: "Car Window Tinting",
    description:
      "Block harmful UV rays, reduce heat, and enhance privacy with our professional window tinting services. We use only the highest-grade ceramic and carbon films that deliver superior clarity and lasting performance.",
    image: "https://prestigeprotectivefilm.com/wp-content/uploads/2024/09/Paint-Protection-Film-Birmingham-Portfolio.webp",
  },
  {
    title: "Ceramic Coating",
    description:
      "Protect your vehicle's paint with our nano-ceramic coating technology. This ultra-durable, hydrophobic layer creates a mirror-like finish that shields against contaminants, scratches, and UV damage for years.",
    image: "https://prestigeprotectivefilm.com/wp-content/uploads/2024/09/Tesla-Ceramic-Coating-Waterford.webp",
  },
  {
    title: "Vinyl Wrapping",
    description:
      "Transform your vehicle's look without a permanent paint job. Our premium vinyl wraps are available in endless colors, textures, and finishes — from matte to chrome — giving your car a completely fresh, head-turning identity.",
    image: "https://prestigeprotectivefilm.com/wp-content/uploads/al_opt_content/IMAGE/prestigeprotectivefilm.com/wp-content/uploads/2024/10/SON0391-1024x683.jpg.bv_resized_ipad.jpg.bv.webp?bv_host=prestigeprotectivefilm.com",
  },
  {
    title: "Wheel Powder Coating",
    description:
      "Revitalize your wheels with a durable, chip-resistant powder coating that looks factory-fresh. Available in a wide spectrum of colors and finishes to perfectly complement your vehicle's style.",
    image: "https://prestigeprotectivefilm.com/wp-content/uploads/al_opt_content/IMAGE/prestigeprotectivefilm.com/wp-content/uploads/2024/10/SON0327-2-1024x683.jpg.bv_resized_ipad.jpg.bv.webp?bv_host=prestigeprotectivefilm.com",
  },
  {
    title: "Paint Protection Film",
    description:
      "Shield your vehicle's paintwork from rock chips, road debris, and environmental hazards with our self-healing paint protection film. Applied by certified installers using computer-cut precision for a seamless, invisible finish.",
    image: "https://prestigeprotectivefilm.com/wp-content/uploads/al_opt_content/IMAGE/prestigeprotectivefilm.com/wp-content/uploads/2024/10/SON0112-2-1024x683.jpg.bv_resized_ipad.jpg.bv.webp?bv_host=prestigeprotectivefilm.com",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-24 bg-[#0a0a0a] relative overflow-hidden"
    >
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#c8a44a 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider" />
            <span
              className="text-[#c8a44a] text-xs font-bold uppercase tracking-widest"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              What We Offer
            </span>
            <div className="section-divider" />
          </div>
          <h2
            className="text-3xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Our Premium{" "}
            <span className="text-gradient-gold">Protection Services</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base" style={{ fontFamily: "var(--font-open-sans)" }}>
            From paint protection to window tinting, we offer a comprehensive suite of automotive enhancement and protection solutions tailored to your needs.
          </p>
        </div>

        {/* Service cards grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="card-dark group rounded-xl overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="service-card-img h-56 overflow-hidden bg-[#111]">
                <Image
                  src={service.image}
                  alt={`${service.title} - Prestige Protective Films Michigan`}
                  width={500}
                  height={350}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  unoptimized
                />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Number badge */}
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="text-[#c8a44a] text-3xl font-black opacity-30"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className="text-white text-lg font-bold group-hover:text-[#c8a44a] transition-colors"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {service.title}
                  </h3>
                </div>

                <div className="w-10 h-0.5 bg-[#c8a44a] mb-4" />

                <p className="text-gray-400 text-sm leading-relaxed" style={{ fontFamily: "var(--font-open-sans)" }}>
                  {service.description}
                </p>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-[#c8a44a] text-sm font-bold uppercase tracking-wider mt-5 hover:gap-3 transition-all"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Get a Quote
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          ))}

          {/* Extra wide CTA card */}
          <div className="md:col-span-2 lg:col-span-3">
            <div className="bg-gradient-to-r from-[#c8a44a]/10 via-[#c8a44a]/5 to-[#c8a44a]/10 border border-[#c8a44a]/25 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3
                  className="text-white text-xl font-black mb-2"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Not Sure Which Service Is Right for You?
                </h3>
                <p className="text-gray-400 text-sm" style={{ fontFamily: "var(--font-open-sans)" }}>
                  Our experts will assess your vehicle and recommend the perfect protection package.
                </p>
              </div>
              <a href="tel:2482308858" className="btn-gold whitespace-nowrap flex-shrink-0">
                Call (248) 230-8858
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
