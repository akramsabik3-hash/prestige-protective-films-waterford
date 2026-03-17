"use client";

import { useState, useEffect, useCallback } from "react";

const reviews = [
  {
    name: "Marcus T.",
    rating: 5,
    date: "March 2024",
    title: "Flawless PPF Installation — Couldn't Be Happier!",
    review:
      "I had a full front-end paint protection film installed on my BMW M4, and I cannot say enough great things about the team at Prestige Protective Films. The installation was absolutely flawless — not a single bubble, lift, or imperfection. The film virtually disappears on the paint and you'd never even know it's there. My paint now has armor-level protection without compromising the look. Highly recommend!",
  },
  {
    name: "Jessica M.",
    rating: 5,
    date: "February 2024",
    title: "Best Window Tint in Michigan — Period.",
    review:
      "I've had my car tinted twice before at other shops, but nothing compares to the quality here. The ceramic tint they used blocks SO much heat — my black car actually stays cool in the summer now. The install was perfect, no bubbles or peeling at the edges. The staff was incredibly professional, answered all my questions, and finished the job faster than expected. This is the only place I'll ever go for window tinting.",
  },
  {
    name: "David R.",
    rating: 5,
    date: "January 2024",
    title: "Ceramic Coating Transformed My Tesla",
    review:
      "Had the full ceramic coating package done on my Tesla Model 3 and I'm genuinely blown away by the results. The paint looks better than the day I drove it off the lot — deep gloss, water just beads off like magic, and bugs/bird droppings wipe off effortlessly. The team was extremely knowledgeable and took their time doing the prep work properly. Worth every penny. My car looks like a showroom model every single day.",
  },
  {
    name: "Aisha K.",
    rating: 5,
    date: "December 2023",
    title: "Stunning Vinyl Wrap on My Mustang",
    review:
      "I came in wanting a matte black wrap on my Mustang and they absolutely nailed it. The attention to detail around the door handles, mirrors, and bumpers is incredible — every panel is perfectly aligned and smooth. The material quality is top notch and they even did a custom hood accent in satin gold that I didn't expect would look so good. I've gotten so many compliments since picking up the car. This shop is a hidden gem in Michigan!",
  },
  {
    name: "Chris W.",
    rating: 5,
    date: "November 2023",
    title: "Powder Coated My Wheels — Absolutely Stunning",
    review:
      "Brought in four wheels that were scratched and faded and got them powder coated in gloss anthracite. The finish is absolutely stunning — looks better than OEM. The coating is hard as nails and I have zero concerns about chipping or peeling. Turnaround time was great, pricing was fair, and the staff treated me like family. I'll be bringing my second car in for the same treatment.",
  },
  {
    name: "Sarah L.",
    rating: 5,
    date: "October 2023",
    title: "Professional, Honest, and Truly Skilled Team",
    review:
      "What sets Prestige apart is not just their technical skill — it's their honesty. They assessed my car and told me exactly what I needed without trying to upsell me on things I didn't. Got a partial front PPF and windshield treatment and the results are outstanding. The shop is clean, the staff is professional, and the quality speaks for itself. This is the gold standard for automotive protection in the Waterford area.",
  },
  {
    name: "Tyler H.",
    rating: 5,
    date: "September 2023",
    title: "5 Stars Isn't Enough — Exceptional Work",
    review:
      "I brought my brand new Porsche Cayenne in for a full PPF and ceramic combo package and I couldn't be more impressed. These guys treated my car as if it was their own — covered every inch carefully, communicated every step of the process, and delivered the car cleaner than when I dropped it off. The film is invisible and the coating is mirror-smooth. If you drive anything you care about, trust only Prestige Protective Films with it.",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const total = reviews.length;

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % total);
  }, [total]);

  const prev = () => {
    setCurrent((prev) => (prev - 1 + total) % total);
  };

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(next, 5500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, next]);

  const getIndex = (offset: number) => (current + offset + total) % total;

  return (
    <section
      id="testimonials"
      className="py-24 bg-[#0f0f0f] relative overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-0 w-96 h-96 bg-[#c8a44a]/3 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#c8a44a]/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider" />
            <span
              className="text-[#c8a44a] text-xs font-bold uppercase tracking-widest"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Client Reviews
            </span>
            <div className="section-divider" />
          </div>
          <h2
            className="text-3xl md:text-5xl font-black text-white mb-4"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            What Our{" "}
            <span className="text-gradient-gold">Clients Are Saying</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-2">
            <div className="stars text-xl">★★★★★</div>
            <span className="text-gray-400 text-sm">5.0 Google Rating · 100+ Reviews</span>
          </div>
        </div>

        {/* Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          {/* Main review card */}
          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden">
              {/* Cards */}
              <div className="bg-[#1a1a1a] border border-[#c8a44a]/20 rounded-2xl p-8 md:p-12 shadow-2xl shadow-black/50 relative">
                {/* Quote icon */}
                <div className="absolute top-6 right-8 text-[#c8a44a]/10 text-9xl font-serif leading-none select-none">
                  &ldquo;
                </div>

                {/* Stars */}
                <div className="stars text-2xl mb-4">
                  {"★".repeat(reviews[current].rating)}
                </div>

                {/* Title */}
                <h3
                  className="text-white text-xl md:text-2xl font-bold mb-4"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  {reviews[current].title}
                </h3>

                {/* Review text */}
                <p
                  className="text-gray-300 text-base md:text-lg leading-relaxed mb-8 relative z-10"
                  style={{ fontFamily: "var(--font-open-sans)" }}
                >
                  &ldquo;{reviews[current].review}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-4 border-t border-[#c8a44a]/15 pt-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#c8a44a] to-[#a8841a] flex items-center justify-center text-[#0a0a0a] font-black text-lg flex-shrink-0">
                    {reviews[current].name.charAt(0)}
                  </div>
                  <div>
                    <div
                      className="text-white font-bold text-base"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {reviews[current].name}
                    </div>
                    <div className="text-gray-500 text-sm">
                      Verified Google Review · {reviews[current].date}
                    </div>
                  </div>
                  <div className="ml-auto">
                    <svg className="w-8 h-8 text-[#c8a44a]/30" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12.545 10.239v3.821h5.445c-.712 2.315-2.647 3.972-5.445 3.972a6.033 6.033 0 110-12.064c1.498 0 2.866.549 3.921 1.453l2.814-2.814A9.969 9.969 0 0012.545 2C7.021 2 2.543 6.477 2.543 12s4.478 10 10.002 10c8.396 0 10.249-7.85 9.426-11.748l-9.426-.013z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border border-[#c8a44a]/30 text-[#c8a44a] hover:bg-[#c8a44a] hover:text-[#0a0a0a] transition-all flex items-center justify-center"
              aria-label="Previous review"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`transition-all rounded-full ${
                    i === current
                      ? "w-8 h-2.5 bg-[#c8a44a]"
                      : "w-2.5 h-2.5 bg-[#c8a44a]/30 hover:bg-[#c8a44a]/60"
                  }`}
                  aria-label={`Review ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full border border-[#c8a44a]/30 text-[#c8a44a] hover:bg-[#c8a44a] hover:text-[#0a0a0a] transition-all flex items-center justify-center"
              aria-label="Next review"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Review counter row */}
          <div className="flex justify-center gap-4 mt-6 flex-wrap">
            {reviews.map((r, i) => (
              <button
                key={r.name}
                onClick={() => setCurrent(i)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                  i === current
                    ? "border-[#c8a44a] text-[#c8a44a] bg-[#c8a44a]/10"
                    : "border-white/10 text-gray-500 hover:border-[#c8a44a]/40 hover:text-gray-300"
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>

        {/* Google review CTA */}
        <div className="text-center mt-12">
          <a
            href="https://www.google.com/maps?cid=9792857212718708151"
            rel="noopener noreferrer"
            target="_blank"
            className="inline-flex items-center gap-2 text-[#c8a44a] text-sm font-semibold hover:underline"
          >
            Read All Reviews on Google
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>

        {/* Prefetch invisible cards */}
        <div className="hidden">
          {[1, 2].map((offset) => (
            <div key={offset} aria-hidden>{reviews[getIndex(offset)].name}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
