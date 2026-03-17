"use client";

import Script from "next/script";

export default function EmbedSection() {
  return (
    <section className="py-24 bg-[#111111] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider" />
            <span
              className="text-[#c8a44a] text-xs font-bold uppercase tracking-widest"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Explore Our Work
            </span>
            <div className="section-divider" />
          </div>
          <h2
            className="text-3xl md:text-5xl font-black text-white"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Our Service{" "}
            <span className="text-gradient-gold">Map &amp; Gallery</span>
          </h2>
        </div>

        {/* Two embeds side by side */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Service area map */}
          <div className="rounded-2xl overflow-hidden border border-[#c8a44a]/20 shadow-2xl shadow-black/50 bg-[#1a1a1a]">
            <div className="bg-[#1a1a1a] border-b border-[#c8a44a]/15 px-6 py-4 flex items-center gap-3">
              <div className="w-8 h-8 bg-[#c8a44a]/10 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-[#c8a44a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
              </div>
              <div>
                <h3
                  className="text-white text-sm font-bold"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Service Coverage Map
                </h3>
                <p className="text-gray-500 text-xs">Southeast Michigan — all our service areas</p>
              </div>
            </div>
            <div className="w-full overflow-hidden">
              <iframe
                src="https://www.google.com/maps/d/embed?mid=14bKVdVVthJgd8kpLe5EdqnerwwahUc8&ehbc=2E312F"
                width="100%"
                height="480"
                style={{ border: 0, display: "block" }}
                title="Prestige Protective Films Service Area Map"
                loading="lazy"
              />
            </div>
          </div>

          {/* Photo gallery */}
          <div className="rounded-2xl overflow-hidden border border-[#c8a44a]/20 shadow-2xl shadow-black/50 bg-[#1a1a1a]">
            <div className="bg-[#1a1a1a] border-b border-[#c8a44a]/15 px-6 py-4 flex items-center gap-3">
              <div className="w-8 h-8 bg-[#c8a44a]/10 rounded-lg flex items-center justify-center">
                <svg className="w-4 h-4 text-[#c8a44a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3
                  className="text-white text-sm font-bold"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  Our Work Gallery
                </h3>
                <p className="text-gray-500 text-xs">Recent installations &amp; transformations</p>
              </div>
            </div>
            <div className="w-full overflow-hidden">
              <Script
                src="https://cdn.jsdelivr.net/npm/publicalbum@latest/embed-ui.min.js"
                strategy="lazyOnload"
              />
              <div
                className="pa-gallery-player-widget"
                style={{ width: "100%", height: "480px", display: "none" }}
                data-link="https://photos.app.goo.gl/gYfBtn7thkqCx8Cz7"
                data-title="Prestige Protective Films · Saturday, Feb 14 📸"
                data-description="Shared album · Tap to view!"
              >
                <object data="https://lh3.googleusercontent.com/pw/AP1GczPDDjIZ7bJ3svlM79g4t-sVVBqlg8h3sDQMe6Td5WIpAxEQ_ADeQO1hx2IDxSggfk2jVccj47DfoC6WpV3Fo7vwyOLY4vNxk8dCCcj2TGyaZ4ivBnY=w1920-h1080" />
                <object data="https://lh3.googleusercontent.com/pw/AP1GczNDxL_1cAg5JwZ8E1waJSBPYQcd0OMHNzZVPLkc8dxTHeZUwPEJ2ZK2akhK5iHGlLCXP6MDm6Zusgoy1K0vKCrtO-vXK3tUb9BP1zhpZoYRZ7mTXNk=w1920-h1080" />
                <object data="https://lh3.googleusercontent.com/pw/AP1GczMsrHZ5Vvxue-mYACZT6x_56f5S9lAo9dOZKmi1d113YKP2ol_5Q_y_QVNnfnDPlIWgH1q_ZF0k6yU1cZo0Mmt2mIUEP7S-H90dvJRhxMrO-bRhOkA=w1920-h1080" />
                <object data="https://lh3.googleusercontent.com/pw/AP1GczM7rVXfgGbHQ5A3yEyUFOw5-K3RqglZPzaQy-JnOpEaUQgLAXUyE85MifoqiPLhrEG_qlwWm2aO8vQPTS06cbN1u0bLKR5nZIaJhROQW_p0RPrdlC8=w1920-h1080" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
