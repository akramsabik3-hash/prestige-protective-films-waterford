"use client";

import { useState } from "react";

const faqs = [
  {
    question: "What types of window tinting films do you use, and which is best for Michigan?",
    answer:
      "We offer a range of premium window tinting options including dyed, carbon, and ceramic films. For Michigan's climate — with intense summer heat and harsh UV exposure — we recommend our nano-ceramic films, which offer the highest heat rejection (up to 60%), block 99% of UV rays, and maintain signal clarity for electronics. Ceramic tint also resists fading and discoloration far longer than conventional films, making it the best long-term investment for Michigan drivers.",
  },
  {
    question: "How long does window tinting last, and does it come with a warranty?",
    answer:
      "The lifespan of window tint depends on the film quality and installation method. Our premium ceramic films are engineered to last 10+ years without significant fading, bubbling, or peeling. Every installation we perform comes backed by our comprehensive workmanship warranty as well as the manufacturer's product warranty, ensuring your investment is fully protected long after you drive off our lot.",
  },
  {
    question: "What is paint protection film (PPF) and what does it protect against?",
    answer:
      "Paint Protection Film (PPF) is an ultra-clear, self-healing polyurethane film applied to your vehicle's painted surfaces to shield against rock chips, road debris, bug splatter, bird droppings, minor scratches, and UV exposure. Our PPF features self-healing technology — meaning minor surface scratches will disappear on their own with heat. It's virtually invisible, preserves your factory paint color, and significantly maintains resale value by keeping your paint in pristine condition.",
  },
  {
    question: "How long does ceramic coating last, and is it worth the investment?",
    answer:
      "A professionally applied ceramic coating typically lasts 3 to 7 years depending on the grade selected and how well the vehicle is maintained. Unlike waxes that wash away within weeks, ceramic coatings chemically bond to the paint surface, creating a permanent hydrophobic barrier against contaminants, UV rays, and oxidation. For vehicle owners who want a showroom finish that requires minimal upkeep and protects long-term value, a professional ceramic coating is absolutely worth the investment.",
  },
  {
    question: "Can you wrap any vehicle, and how long does vinyl wrapping take?",
    answer:
      "Yes — we can wrap virtually any vehicle, including cars, SUVs, trucks, vans, and luxury vehicles. The time required depends on the scope of the wrap. A full vehicle wrap typically takes 2–4 days, while partial wraps, hood wraps, or accent pieces can often be completed within a day. We use only top-tier vinyl from leading manufacturers, ensuring a smooth, durable finish in any color, texture, or pattern you can imagine.",
  },
  {
    question: "How do I care for my vehicle after ceramic coating or PPF installation?",
    answer:
      "After ceramic coating or PPF, we recommend avoiding washing your vehicle for the first 7 days to allow the product to fully cure. After that, hand washing with pH-neutral car soap and soft microfiber towels is ideal. Avoid automatic car washes with harsh brushes. For ceramic-coated vehicles, an annual maintenance inspection ensures the coating performs at its best. We provide detailed aftercare instructions with every service so you know exactly how to keep your protection performing optimally.",
  },
  {
    question: "Is window tinting legal in Michigan, and what are the limits?",
    answer:
      "Yes, window tinting is legal in Michigan, but there are specific regulations. Michigan law allows front side windows to have a minimum of 35% VLT (visible light transmission), while rear side windows and rear windows can be tinted to any darkness. We are fully familiar with Michigan's tinting laws and will help you select a film that enhances your comfort and privacy while keeping your vehicle 100% compliant with state regulations.",
  },
  {
    question: "What is wheel powder coating and how long does it last?",
    answer:
      "Powder coating is a dry finishing process where electrostatically charged powder is applied to your wheels and then cured under heat to create a hard, durable finish. It is far more resilient than standard paint — resistant to chipping, fading, corrosion, and chemical exposure from road salt and brake dust. A quality powder coat on properly prepared wheels can easily last 10–15 years with basic maintenance, making it the premium choice for both aesthetics and long-term protection.",
  },
  {
    question: "How much does your window tinting or paint protection service cost?",
    answer:
      "Pricing varies based on the vehicle size, service type, film grade selected, and coverage area. We believe in transparent, honest pricing with no hidden fees. We encourage you to call us at (248) 230-8858 or visit our shop for a free, no-obligation quote tailored to your specific vehicle and needs. We work with a range of budgets and offer options at every price point without ever compromising on the quality of materials or installation.",
  },
  {
    question: "Do I need an appointment or can I walk in?",
    answer:
      "While we always do our best to accommodate walk-in customers, we strongly recommend scheduling an appointment in advance to ensure we can dedicate the proper time and attention to your vehicle. Our shop is open Monday through Friday from 9:00 AM to 6:00 PM, and Saturday and Sunday by appointment only. You can book your appointment by calling (248) 230-8858. Same-day or next-day appointments are often available depending on our current schedule.",
  },
];

export default function FAQsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      className="py-24 bg-[#111111] relative overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#c8a44a]/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider" />
            <span
              className="text-[#c8a44a] text-xs font-bold uppercase tracking-widest"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Got Questions?
            </span>
            <div className="section-divider" />
          </div>
          <h2
            className="text-3xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Frequently Asked{" "}
            <span className="text-gradient-gold">Questions</span>
          </h2>
          <p className="text-gray-400 text-base" style={{ fontFamily: "var(--font-open-sans)" }}>
            Everything you need to know about our automotive protection services.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`rounded-xl border overflow-hidden transition-all duration-200 ${
                openIndex === index
                  ? "border-[#c8a44a]/50 bg-[#1a1a1a]"
                  : "border-[#c8a44a]/10 bg-[#1a1a1a] hover:border-[#c8a44a]/30"
              }`}
            >
              <button
                className="faq-question w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <span
                  className={`text-base font-bold pr-4 transition-colors ${
                    openIndex === index ? "text-[#c8a44a]" : "text-white"
                  }`}
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  <span className="text-[#c8a44a]/40 text-sm mr-3">
                    Q{String(index + 1).padStart(2, "0")}
                  </span>
                  {faq.question}
                </span>

                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all ${
                    openIndex === index
                      ? "bg-[#c8a44a] border-[#c8a44a] text-[#0a0a0a] rotate-180"
                      : "border-[#c8a44a]/30 text-[#c8a44a]"
                  }`}
                >
                  <svg className="w-4 h-4 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 border-t border-[#c8a44a]/10">
                  <p
                    className="text-gray-300 text-sm leading-relaxed pt-4"
                    style={{ fontFamily: "var(--font-open-sans)" }}
                  >
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 text-sm mb-4" style={{ fontFamily: "var(--font-open-sans)" }}>
            Still have questions? Our team is happy to help!
          </p>
          <a href="tel:2482308858" className="btn-gold inline-block">
            Call (248) 230-8858
          </a>
        </div>
      </div>
    </section>
  );
}
