const socialLinks = [
  {
    label: "Facebook",
    url: "https://www.facebook.com/103256698390903",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    color: "hover:bg-[#1877F2] hover:border-[#1877F2]",
  },
  {
    label: "YouTube",
    url: "https://www.youtube.com/@fahadhali",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
    color: "hover:bg-[#FF0000] hover:border-[#FF0000]",
  },
  {
    label: "Instagram",
    url: "https://www.instagram.com/prestigeprotectivefilm/",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
    color: "hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#e6683c] hover:via-[#dc2743] hover:via-[#cc2366] hover:to-[#bc1888] hover:border-[#e1306c]",
  },
  {
    label: "TikTok",
    url: "https://www.tiktok.com/@mister.ppf",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.84 1.56V6.78a4.85 4.85 0 01-1.07-.09z" />
      </svg>
    ),
    color: "hover:bg-[#010101] hover:border-[#69C9D0]",
  },
  {
    label: "Yelp",
    url: "https://www.yelp.com/biz/prestige-protective-films-waterford-township",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.16 12.73l-4.41 1.29c-.96.28-1.77-.49-1.52-1.45l1.29-4.41a1.14 1.14 0 011.84-.62l3.12 3.12c.64.64.39 1.77-.32 2.07zm-10.54-9.6c0-.82.99-1.18 1.58-.62l3.12 3.12c.56.56.27 1.52-.47 1.72l-4.41 1.29c-.96.28-1.77-.49-1.52-1.45l1.29-4.41c.01-.21.21-.28.41-.28v.63zm-7.57 13.74c-.57-.6-.26-1.55.49-1.72l4.41-1.29c.96-.28 1.77.49 1.52 1.45L7.18 19.72a1.14 1.14 0 01-1.84.62l-3.12-3.12c-.07-.08-.13-.17-.17-.35zm10.65-5.24c0-.82.66-1.48 1.48-1.48s1.48.66 1.48 1.48-.66 1.48-1.48 1.48-1.48-.66-1.48-1.48z" />
      </svg>
    ),
    color: "hover:bg-[#D32323] hover:border-[#D32323]",
  },
  {
    label: "Google Photos",
    url: "https://photos.app.goo.gl/gYfBtn7thkqCx8Cz7",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 13.5v-7l6 3.5-6 3.5z" />
      </svg>
    ),
    color: "hover:bg-[#4285F4] hover:border-[#4285F4]",
  },
  {
    label: "Google Maps",
    url: "https://www.google.com/maps/d/edit?mid=14bKVdVVthJgd8kpLe5EdqnerwwahUc8&usp=sharing",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
      </svg>
    ),
    color: "hover:bg-[#34A853] hover:border-[#34A853]",
  },
  {
    label: "Google Earth",
    url: "https://earth.google.com/web/@42.6385015,-83.3320265,0a,19348.89057522d,30y,0h,0t,0r/data=CgRCAggBMigKJgokCiAxNGJLVmRWVnRoSmdkOGtwTGU1RWRxbmVyd3dhaFVjOCACOgMKATBCAggASggI2q661QYQAQ?utm_source=mymaps",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
      </svg>
    ),
    color: "hover:bg-[#1a73e8] hover:border-[#1a73e8]",
  },
  {
    label: "Google Sites",
    url: "https://sites.google.com/view/prestige-protection-films/home",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
      </svg>
    ),
    color: "hover:bg-[#0F9D58] hover:border-[#0F9D58]",
  },
];

const directoryLinks = [
  { label: "Qdexx", url: "https://www.qdexx.com/US/MI/Waterford%20Township/Business%20Services/US-MI-Waterford-Township-Business-Services-Prestige-Protective-Films-Window-Tinting-Wrap-PPF-Prestige-Protective-Films" },
  { label: "Do214", url: "https://do214.com/prestigeprotectivefilms" },
  { label: "Storeboard", url: "https://www.storeboard.com/prestigeprotectivefilms-6102227" },
  { label: "Cybo", url: "https://www.cybo.com/US-biz/prestige-protective-films-window-tinting" },
  { label: "HubSpot Blog", url: "https://245004215.hs-sites-na2.com/blog/prestige-protective-films-window-tinting-wrap-ppf" },
  { label: "Trepup", url: "https://www.trepup.com/@prestigeprotective" },
  { label: "Untappd", url: "https://untappd.com/user/Prestigeprotectivefilms" },
  { label: "Enroll Business", url: "https://us.enrollbusiness.com/BusinessProfile/7708933/Prestige-Protective-Films-Window-Tinting-Wrap-PPF-Waterford-MI-48328" },
  { label: "Choice Directory", url: "https://www.choice.directory/waterford-township/auto-body-shop-cars/prestige-protective-films" },
  { label: "ProvenExpert", url: "https://www.provenexpert.com/prestige-protective-films-window-tinting-wrap-ppf/" },
  { label: "Place123", url: "http://www.place123.net/place/prestige-protective-films-waterford-township-united-states" },
  { label: "CallUpContact", url: "https://www.callupcontact.com/b/businessprofile/Prestige_Protective_Films_Window_Tinting_Wrap_PPF/9953055" },
  { label: "SupplyAutonomy", url: "https://supplyautonomy.com/prestigeprotectivefilmswindowtintingwrapppf.us" },
  { label: "HelpSellMyFSBO", url: "https://helpsellmyfsbo.com/waterford-township/prestige-protective-films-window-tinting-wrap-ppf" },
  { label: "Free Business Dir.", url: "https://freebusinessdirectory.com//search_res_show.php?co=657586&lng=en" },
];

export default function FollowUsSection() {
  return (
    <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#c8a44a]/2 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="section-divider" />
            <span
              className="text-[#c8a44a] text-xs font-bold uppercase tracking-widest"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Stay Connected
            </span>
            <div className="section-divider" />
          </div>
          <h3
            className="text-3xl md:text-4xl font-black text-white mb-3"
            style={{ fontFamily: "var(--font-montserrat)" }}
          >
            Follow <span className="text-gradient-gold">Us</span>
          </h3>
          <p className="text-gray-400 text-sm" style={{ fontFamily: "var(--font-open-sans)" }}>
            Stay up to date with our latest work, promotions, and automotive tips across all platforms.
          </p>
        </div>

        {/* Social icons */}
        <div className="flex flex-wrap justify-center gap-4 mb-14">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              title={link.label}
              className={`group flex items-center gap-3 bg-[#1a1a1a] border border-[#c8a44a]/20 text-gray-300 hover:text-white rounded-xl px-5 py-3 transition-all duration-200 ${link.color}`}
            >
              <span className="flex-shrink-0">{link.icon}</span>
              <span
                className="text-sm font-semibold"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {link.label}
              </span>
            </a>
          ))}
        </div>

        {/* Directory listings divider */}
        <div className="border-t border-[#c8a44a]/10 pt-12">
          <div className="text-center mb-8">
            <h4
              className="text-white text-lg font-bold mb-2"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Find Us on Business Directories
            </h4>
            <p className="text-gray-500 text-sm" style={{ fontFamily: "var(--font-open-sans)" }}>
              We&apos;re listed on many trusted platforms for your convenience.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {directoryLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-[#c8a44a] text-xs font-semibold uppercase tracking-wide border border-white/8 hover:border-[#c8a44a]/40 px-4 py-2 rounded-full transition-all bg-[#1a1a1a] hover:bg-[#c8a44a]/5"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
