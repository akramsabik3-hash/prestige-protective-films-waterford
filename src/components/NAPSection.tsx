export default function NAPSection() {
  return (
    <section
      id="contact"
      className="py-24 bg-[#0a0a0a] relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#c8a44a]/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider" />
            <span
              className="text-[#c8a44a] text-xs font-bold uppercase tracking-widest"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Find Us
            </span>
            <div className="section-divider" />
          </div>
          <h2
            className="text-3xl md:text-5xl font-black text-white"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Our Business{" "}
            <span className="text-gradient-gold">Details</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* NAP info card */}
          <div className="bg-[#1a1a1a] border border-[#c8a44a]/20 rounded-2xl p-8 space-y-6">
            <h3
              className="text-white text-2xl font-black border-b border-[#c8a44a]/20 pb-4"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Prestige Protective Films
              <span className="block text-[#c8a44a] text-sm font-semibold mt-1 tracking-wide uppercase">
                Window Tinting, Wrap, PPF
              </span>
            </h3>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#c8a44a]/10 rounded-lg flex items-center justify-center flex-shrink-0 nap-icon">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <div
                  className="text-[#c8a44a] text-xs font-bold uppercase tracking-wider mb-1"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Address
                </div>
                <p className="text-gray-300 text-sm leading-relaxed" style={{ fontFamily: "var(--font-open-sans)" }}>
                  2489 Elizabeth Lake Rd Unit 100<br />
                  Waterford Township, MI 48328
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#c8a44a]/10 rounded-lg flex items-center justify-center flex-shrink-0 nap-icon">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </div>
              <div>
                <div
                  className="text-[#c8a44a] text-xs font-bold uppercase tracking-wider mb-1"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Phone
                </div>
                <a
                  href="tel:2482308858"
                  className="text-gray-300 text-sm hover:text-[#c8a44a] transition-colors"
                  style={{ fontFamily: "var(--font-open-sans)" }}
                >
                  (248) 230-8858
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#c8a44a]/10 rounded-lg flex items-center justify-center flex-shrink-0 nap-icon">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <div
                  className="text-[#c8a44a] text-xs font-bold uppercase tracking-wider mb-1"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Business Hours
                </div>
                <div className="text-gray-300 text-sm space-y-1" style={{ fontFamily: "var(--font-open-sans)" }}>
                  <div className="flex justify-between gap-8">
                    <span>Mon – Fri</span>
                    <span className="text-white font-semibold">9:00 AM – 6:00 PM</span>
                  </div>
                  <div className="flex justify-between gap-8">
                    <span>Sat – Sun</span>
                    <span className="text-[#c8a44a] font-semibold">Appointments Only</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Website */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#c8a44a]/10 rounded-lg flex items-center justify-center flex-shrink-0 nap-icon">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16A8 8 0 0010 2zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <div
                  className="text-[#c8a44a] text-xs font-bold uppercase tracking-wider mb-1"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Website
                </div>
                <a
                  href="https://prestigeprotectivefilm.com/"
                  rel="dofollow"
                  className="text-gray-300 text-sm hover:text-[#c8a44a] transition-colors"
                  style={{ fontFamily: "var(--font-open-sans)" }}
                >
                  prestigeprotectivefilm.com
                </a>
              </div>
            </div>

            {/* CTA */}
            <a href="tel:2482308858" className="btn-gold w-full text-center block mt-4">
              Book Your Appointment
            </a>
          </div>

          {/* Google Map */}
          <div className="rounded-2xl overflow-hidden border border-[#c8a44a]/20 shadow-2xl shadow-black/50 h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2935.072549030989!2d-83.33747158813203!3d42.63862191733663!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8824dd93cd6243c9%3A0x87e737c00c3875b7!2sPrestige%20Protective%20Films%20-%20Window%20Tinting%2C%20Wrap%2C%20PPF!5e0!3m2!1sen!2s!4v1773513563402!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "400px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Prestige Protective Films Location Map"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
