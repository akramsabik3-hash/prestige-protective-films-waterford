const reasons = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: "Certified & Experienced Installers",
    description:
      "Our technicians are factory-trained and hold certifications in paint protection film and window tinting installation. With years of hands-on experience across hundreds of vehicles, we deliver precision results that meet the highest industry standards every single time.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    title: "Premium Products & Materials Only",
    description:
      "We never compromise on quality. Every product we use — from window films and protective coatings to vinyl wraps and powder coat materials — is sourced from the world's leading manufacturers. Premium inputs deliver premium results, and your vehicle deserves nothing less.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "Deep-Rooted Local Expertise",
    description:
      "As a locally owned and operated business in Waterford Township, we understand Michigan's unique climate challenges — from harsh winters to intense summer sun. Our services are tailored to provide protection that holds up against the specific conditions vehicles face in Southeast Michigan year-round.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Customer Satisfaction Guaranteed",
    description:
      "Your satisfaction is our highest priority — we don't consider a job done until you are completely happy with the results. From your first consultation to the moment you drive away, we maintain transparent communication, respect your time, and back every service with our quality guarantee.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-24 bg-[#111111] relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(135deg, #c8a44a 25%, transparent 25%), linear-gradient(225deg, #c8a44a 25%, transparent 25%), linear-gradient(315deg, #c8a44a 25%, transparent 25%), linear-gradient(45deg, #c8a44a 25%, transparent 25%)",
          backgroundSize: "20px 20px",
          backgroundPosition: "0 0, 10px 0, 10px -10px, 0px 10px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider" />
            <span
              className="text-[#c8a44a] text-xs font-bold uppercase tracking-widest"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Our Advantage
            </span>
            <div className="section-divider" />
          </div>
          <h2
            className="text-3xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Why Michigan Drivers{" "}
            <span className="text-gradient-gold">Choose Prestige</span> First
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-base" style={{ fontFamily: "var(--font-open-sans)" }}>
            We&apos;ve built our reputation one vehicle at a time — through exceptional craftsmanship, honest service, and a relentless commitment to quality.
          </p>
        </div>

        {/* Reasons grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group bg-[#1a1a1a] border border-[#c8a44a]/15 rounded-2xl p-8 flex gap-6 hover:border-[#c8a44a]/40 hover:shadow-[0_10px_40px_rgba(0,0,0,0.4),0_0_20px_rgba(200,164,74,0.08)] transition-all duration-300"
            >
              {/* Icon */}
              <div className="flex-shrink-0 w-16 h-16 bg-[#c8a44a]/10 border border-[#c8a44a]/20 rounded-xl flex items-center justify-center text-[#c8a44a] group-hover:bg-[#c8a44a]/20 transition-colors">
                {reason.icon}
              </div>

              {/* Content */}
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="text-[#c8a44a]/20 text-2xl font-black"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    0{index + 1}
                  </span>
                  <h3
                    className="text-white text-lg font-bold group-hover:text-[#c8a44a] transition-colors"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {reason.title}
                  </h3>
                </div>
                <p
                  className="text-gray-400 text-sm leading-relaxed"
                  style={{ fontFamily: "var(--font-open-sans)" }}
                >
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
