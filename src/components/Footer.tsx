import Image from "next/image";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const services = [
    "Car Window Tinting",
    "Ceramic Coating",
    "Vinyl Wrapping",
    "Wheel Powder Coating",
    "Paint Protection Film",
  ];

  const serviceAreas = [
    "Waterford, MI",
    "Pontiac, MI",
    "West Bloomfield, MI",
    "Auburn Hills, MI",
    "Clarkston, MI",
    "Birmingham, MI",
    "Troy, MI",
  ];

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Our Services", href: "#services" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Service Areas", href: "#service-areas" },
    { label: "FAQs", href: "#faqs" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <footer className="bg-[#080808] border-t border-[#c8a44a]/15 relative overflow-hidden">
      {/* Gold top accent line */}
      <div className="h-1 bg-gradient-to-r from-transparent via-[#c8a44a] to-transparent" />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Image
              src="https://prestigeprotectivefilm.com/wp-content/uploads/al_opt_content/IMAGE/prestigeprotectivefilm.com/wp-content/uploads/2024/04/prestige-protective-films-logo-edited.png.bv_resized_desktop.png.bv.webp?bv_host=prestigeprotectivefilm.com"
              alt="Prestige Protective Films Logo"
              width={160}
              height={56}
              className="h-12 w-auto object-contain mb-4"
              unoptimized
            />
            <p
              className="text-gray-500 text-sm leading-relaxed mb-5"
              style={{ fontFamily: "var(--font-open-sans)" }}
            >
              Southeast Michigan&apos;s premier destination for professional window tinting, paint protection film, ceramic coating, vinyl wrapping, and wheel powder coating services.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              <a
                href="https://www.facebook.com/103256698390903"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#1a1a1a] border border-[#c8a44a]/15 flex items-center justify-center text-gray-500 hover:text-white hover:bg-[#1877F2] hover:border-[#1877F2] transition-all"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/prestigeprotectivefilm/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#1a1a1a] border border-[#c8a44a]/15 flex items-center justify-center text-gray-500 hover:text-white hover:border-[#e1306c] hover:bg-[#e1306c] transition-all"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@fahadhali"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#1a1a1a] border border-[#c8a44a]/15 flex items-center justify-center text-gray-500 hover:text-white hover:bg-[#FF0000] hover:border-[#FF0000] transition-all"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@mister.ppf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#1a1a1a] border border-[#c8a44a]/15 flex items-center justify-center text-gray-500 hover:text-white hover:bg-[#010101] hover:border-[#69C9D0] transition-all"
                aria-label="TikTok"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.84 1.56V6.78a4.85 4.85 0 01-1.07-.09z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4
              className="text-white font-bold text-sm uppercase tracking-widest mb-5 pb-3 border-b border-[#c8a44a]/20"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="flex items-center gap-2 text-gray-500 hover:text-[#c8a44a] text-sm transition-colors"
                    style={{ fontFamily: "var(--font-open-sans)" }}
                  >
                    <svg className="w-3 h-3 text-[#c8a44a]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4
              className="text-white font-bold text-sm uppercase tracking-widest mb-5 pb-3 border-b border-[#c8a44a]/20"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="flex items-center gap-2 text-gray-500 hover:text-[#c8a44a] text-sm transition-colors"
                    style={{ fontFamily: "var(--font-open-sans)" }}
                  >
                    <svg className="w-3 h-3 text-[#c8a44a]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                    </svg>
                    {service}
                  </a>
                </li>
              ))}
            </ul>

            <h4
              className="text-white font-bold text-sm uppercase tracking-widest mt-8 mb-5 pb-3 border-b border-[#c8a44a]/20"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Service Areas
            </h4>
            <ul className="space-y-2">
              {serviceAreas.map((area) => (
                <li key={area}>
                  <a
                    href="#service-areas"
                    className="flex items-center gap-2 text-gray-500 hover:text-[#c8a44a] text-sm transition-colors"
                    style={{ fontFamily: "var(--font-open-sans)" }}
                  >
                    <svg className="w-3 h-3 text-[#c8a44a]" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {area}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h4
              className="text-white font-bold text-sm uppercase tracking-widest mb-5 pb-3 border-b border-[#c8a44a]/20"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Contact Us
            </h4>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 text-[#c8a44a] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <p className="text-gray-500 text-sm leading-relaxed" style={{ fontFamily: "var(--font-open-sans)" }}>
                  2489 Elizabeth Lake Rd Unit 100<br />
                  Waterford Township, MI 48328
                </p>
              </div>

              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-[#c8a44a] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <a href="tel:2482308858" className="text-gray-500 hover:text-[#c8a44a] text-sm transition-colors" style={{ fontFamily: "var(--font-open-sans)" }}>
                  (248) 230-8858
                </a>
              </div>

              <div className="flex items-start gap-3">
                <svg className="w-4 h-4 text-[#c8a44a] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                <div className="text-gray-500 text-sm" style={{ fontFamily: "var(--font-open-sans)" }}>
                  <div>Mon–Fri: 9:00 AM – 6:00 PM</div>
                  <div className="text-[#c8a44a]">Sat–Sun: By Appointment</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-[#c8a44a] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16A8 8 0 0010 2zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z" clipRule="evenodd" />
                </svg>
                <a
                  href="https://prestigeprotectivefilm.com/"
                  rel="dofollow"
                  className="text-gray-500 hover:text-[#c8a44a] text-sm transition-colors"
                  style={{ fontFamily: "var(--font-open-sans)" }}
                >
                  prestigeprotectivefilm.com
                </a>
              </div>
            </div>

            {/* Call CTA */}
            <a href="tel:2482308858" className="btn-gold mt-6 block text-center text-sm py-3">
              Book an Appointment
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#c8a44a]/10 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p
            className="text-gray-600 text-xs text-center"
            style={{ fontFamily: "var(--font-open-sans)" }}
          >
            &copy; {currentYear}{" "}
            <a
              href="https://prestigeprotectivefilm.com/"
              rel="dofollow"
              className="text-[#c8a44a]/70 hover:text-[#c8a44a] transition-colors"
            >
              Prestige Protective Films
            </a>
            . All Rights Reserved. | Window Tinting Service in Michigan
          </p>
          <div className="flex items-center gap-1">
            <span className="text-gray-700 text-xs" style={{ fontFamily: "var(--font-open-sans)" }}>
              Waterford Township, MI 48328
            </span>
            <span className="text-[#c8a44a]/30 mx-2">|</span>
            <a
              href="https://www.google.com/maps?cid=9792857212718708151"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-[#c8a44a] text-xs transition-colors"
            >
              View on Google Maps
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
