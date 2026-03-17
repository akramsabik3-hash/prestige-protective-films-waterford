import Image from "next/image";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 bg-[#0f0f0f] relative overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#c8a44a]/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/60 border border-[#c8a44a]/20">
              <Image
                src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwepUyiEJG2JvJLRvo_z-2VUDG0E9QaNYiy7XMXb_1zIT2g5d07XzoEckfrHp_ACcdK_RE4i7LkLOgXPcbUk71_tUqXHvidn-8CDyhfNXac1ySUgpo2QvI5AVTLc9oijgwONv7A6WlOqD6hiH=w408-h271-k-no"
                alt="Prestige Protective Films - Professional Auto Protection Shop"
                width={600}
                height={400}
                className="w-full h-auto object-cover"
                unoptimized
              />
              {/* Overlay badge */}
              <div className="absolute bottom-6 left-6 bg-[#c8a44a] text-[#0a0a0a] font-black text-sm px-5 py-3 rounded-lg shadow-lg uppercase tracking-wide">
                Trusted Since 2014
              </div>
            </div>

            {/* Floating accent box */}
            <div className="absolute -top-6 -right-6 w-24 h-24 border-t-4 border-r-4 border-[#c8a44a]/40 rounded-tr-2xl pointer-events-none hidden lg:block" />
            <div className="absolute -bottom-6 -left-6 w-24 h-24 border-b-4 border-l-4 border-[#c8a44a]/40 rounded-bl-2xl pointer-events-none hidden lg:block" />
          </div>

          {/* Content side */}
          <div>
            {/* Label */}
            <div className="flex items-center gap-3 mb-4">
              <div className="section-divider" />
              <span
                className="text-[#c8a44a] text-xs font-bold uppercase tracking-widest"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                About Us
              </span>
            </div>

            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Waterford Township&apos;s Most Trusted{" "}
              <span className="text-gradient-gold">Automotive Protection</span> Experts
            </h2>

            <div className="space-y-5 text-gray-300 text-base leading-relaxed" style={{ fontFamily: "var(--font-open-sans)" }}>
              <p>
                At{" "}
                <a
                  href="https://www.google.com/maps?cid=9792857212718708151"
                  rel="dofollow"
                  className="text-[#c8a44a] font-semibold hover:underline"
                >
                  Prestige Protective Films
                </a>
                , we have built a reputation as Southeast Michigan&apos;s premier destination for premium automotive protection services. Founded on the principles of quality craftsmanship and honest customer service, our team of certified technicians brings unmatched expertise to every vehicle that enters our Waterford Township facility. From the moment you contact us to the final reveal of your vehicle, we ensure every detail reflects our commitment to excellence. We work with the finest materials in the industry to provide protection that is as durable as it is visually stunning.
              </p>
              <p>
                Whether you&apos;re looking to protect your investment with industry-leading paint protection film, enhance your privacy and comfort with professional window tinting, or transform your vehicle&apos;s appearance with a ceramic coating or custom vinyl wrap, our specialists have the skills and equipment to deliver results that exceed expectations. We serve a wide range of vehicles — from luxury cars and high-performance sports vehicles to everyday family SUVs — ensuring every client receives a personalized solution tailored to their unique needs and budget. When you choose Prestige Protective Films, you&apos;re choosing confidence, quality, and long-lasting value.
              </p>
            </div>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-3 mt-8">
              {[
                "Certified Technicians",
                "Premium Materials",
                "5-Star Rated",
                "Free Consultation",
              ].map((feat) => (
                <span
                  key={feat}
                  className="flex items-center gap-2 bg-[#1a1a1a] border border-[#c8a44a]/25 text-gray-300 text-xs font-semibold uppercase tracking-wide px-4 py-2 rounded-full"
                >
                  <svg className="w-3.5 h-3.5 text-[#c8a44a]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {feat}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <a href="#services" className="btn-gold">
                Explore Our Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
