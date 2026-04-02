export default function App() {
  return (
    <div className="bg-surface font-body text-on-surface antialiased overflow-x-hidden">

      {/* Top Nav */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm no-line-rule tonal-shift-only">
        <div className="flex justify-between items-center px-6 md:px-12 py-4 md:py-6 max-w-[1920px] mx-auto">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary md:hidden">real_estate_agent</span>
            <div className="text-lg md:text-2xl font-bold tracking-tighter text-[#000d22] font-headline uppercase">
              HIRANANDANI
              <span className="hidden md:inline"> Properties</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8 font-headline tracking-tight font-bold uppercase">
            <a href="#" className="text-[#000d22] opacity-70 hover:text-[#775a19] transition-colors duration-300">Heritage</a>
            <a href="#" className="text-[#000d22] opacity-70 hover:text-[#775a19] transition-colors duration-300">Architecture</a>
            <a href="#" className="text-[#000d22] opacity-70 hover:text-[#775a19] transition-colors duration-300">Exclusives</a>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <button className="bg-primary text-on-primary px-4 md:px-6 py-2 md:py-2.5 rounded-DEFAULT text-xs md:text-sm font-headline font-bold uppercase tracking-wider hover:opacity-90 transition-opacity duration-200">
              Register Interest
            </button>
            <span className="material-symbols-outlined text-primary cursor-pointer hidden md:inline">account_circle</span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen md:min-h-[921px] flex items-center pt-20 md:pt-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            alt="Premium Estate"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3LTLjVJKdRmZf1JV-G8pjBs0Lwqik_ArthwuoqMxDKnEQhQD-CKPGZxXQ1Zk_L_jPfv46d6e5U0athD8mG9rcgeKUgHE3SL-bE5V4E5i122UGjZNgY6vNIsHcLiElyn5LBfO8oGZ-7HSG9qdlSap8RbPtxDdA37AHLcRj2TqXMg8ZYWGbdyoHLmNiaAQ57-reYpGZOOwms_8SDgdMv8rnwKCATa1NJ3Dz_OXHvj2XniG8PGvg6wzTuYyb0rEL_VH-e017qxggk8lC"
          />
          {/* Desktop gradient */}
          <div className="absolute inset-0 hero-gradient hidden md:block" />
          {/* Mobile gradient */}
          <div className="absolute inset-0 bg-hero-overlay md:hidden" />
        </div>

        {/* Desktop layout */}
        <div className="relative z-10 w-full max-w-[1920px] mx-auto px-12 hidden md:grid grid-cols-12 gap-8 items-center">
          <div className="col-span-12 lg:col-span-7">
            <div className="inline-flex items-center gap-3 bg-secondary-container/20 border border-secondary/20 px-4 py-2 mb-8 backdrop-blur-md">
              <span className="text-secondary font-headline font-bold text-sm tracking-widest uppercase">Coming Soon</span>
            </div>
            <h1 className="font-headline font-extrabold text-white text-[3.5rem] leading-[1.1] tracking-tight mb-6">
              Elevating the <br /><span className="text-secondary-fixed-dim">Standard of Living.</span>
            </h1>
            <p className="text-white/80 text-lg max-w-xl mb-10 leading-relaxed font-light">
              We are crafting a new digital gateway to India's most prestigious residences, flats, rentals, and commercial spaces. Your legacy deserves a curated home.
            </p>

            {/* Fee Card */}
            <div className="mb-12 inline-block">
              <div className="bg-surface-container-lowest p-6 flex items-center gap-6 shadow-2xl relative">
                <div className="bg-primary-container p-4">
                  <span className="material-symbols-outlined text-secondary-fixed-dim text-3xl">verified</span>
                </div>
                <div>
                  <p className="text-on-surface-variant text-xs font-headline font-bold uppercase tracking-widest mb-1">Zero cost for owners to list</p>
                  <p className="text-primary text-xl font-headline font-extrabold">
                    Only buyers pay a flat minimal fee of <span className="text-secondary">₹9999.</span>
                  </p>
                </div>
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-secondary" />
              </div>
            </div>

            {/* Signup Form */}
            <div className="max-w-md">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-grow relative">
                  <input
                    type="email"
                    placeholder="Enter your email for early access"
                    className="w-full bg-white/10 border-b border-outline-variant/40 text-white placeholder:text-white/50 px-0 py-4 focus:outline-none focus:border-secondary transition-all"
                  />
                </div>
                <button className="bg-secondary text-on-secondary px-8 py-4 font-headline font-bold uppercase tracking-widest hover:bg-secondary/90 transition-all">
                  Notify Me
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile layout */}
        <div className="relative z-10 w-full px-6 md:hidden">
          <div className="max-w-2xl mx-auto text-center">
            <span className="text-secondary font-headline font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Coming Soon</span>
            <h1 className="font-headline text-5xl font-extrabold text-white tracking-tight mb-6">
              Elevating the Standard of Living.
            </h1>
            <p className="text-on-primary-container text-lg leading-relaxed mb-10 max-w-lg mx-auto">
              We are crafting a new digital gateway to India's most prestigious commercial properties, rentals, and luxury flats.
            </p>

            {/* Pricing Card */}
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-lg mb-10 shadow-2xl">
              <div className="flex flex-col items-center gap-4">
                <span className="material-symbols-outlined text-secondary text-4xl">verified</span>
                <h2 className="text-2xl font-headline font-bold text-white">Zero cost for owners to list.</h2>
                <div className="h-px w-16 bg-secondary/30 my-2" />
                <p className="text-white/80 text-lg">
                  Only buyers pay a flat minimal fee of <span className="text-secondary-container font-bold">₹9999.</span>
                </p>
              </div>
            </div>

            {/* CTA Form */}
            <div className="max-w-md mx-auto">
              <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Enter your email for early access"
                  className="w-full bg-white/10 border-b border-outline-variant/40 text-white placeholder-white/50 py-4 px-0 focus:ring-0 focus:border-secondary transition-colors outline-none text-center"
                />
                <button
                  type="submit"
                  className="w-full bg-primary text-on-primary py-4 px-8 font-headline font-bold tracking-wide hover:opacity-90 transition-all rounded-lg"
                >
                  Notify Me
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Value Pillars — Desktop */}
      <section className="py-32 bg-surface hidden md:block">
        <div className="max-w-[1920px] mx-auto px-12">
          <div className="mb-20">
            <h2 className="font-headline font-bold text-primary text-sm uppercase tracking-[0.3em] mb-4">Our Commitment</h2>
            <div className="h-1 w-24 bg-secondary" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="group">
              <div className="mb-8 overflow-hidden">
                <img
                  alt="Curated Listings"
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAE1K89Jmg8rAsmo4TFSYjwYb9mwk6U57dUfZW3wI5NFJDI9DArnXQbpHTyKdSoa7rykI6Zf9z5Xn6PflBroYqi9r6yzxQr0PHv4ILPBTL7NieaaswO2vFLhyfacHAAGt1I1E-tTvihAC1yiHyhcUiaE3CkMhE-kPC7rZRpC9gEpSY_tFYNSP9Mm7VXOLUVyBg1E6Visuxuq5Ty69FzGMbh6Tr0bIQK30o2yTJW1tNH7JdZteWXuQyqLKi_dJxblfpw7hS2t0JdzjKP"
                />
              </div>
              <h3 className="font-headline font-bold text-primary text-2xl mb-4">Curated Listings</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Every property is hand-selected to ensure it meets the Hiranandani benchmark of excellence. We prioritize architectural integrity and lifestyle harmony.
              </p>
            </div>
            <div className="group">
              <div className="mb-8 overflow-hidden">
                <img
                  alt="Direct Trust"
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAgqPwo59dGKWvUKwx1IMpli1_rvHfVTAElUnwHp7OzxXpEcwOWtPJBw7ZxABEESAS3D73_gnud_Gg9htvooVIZ6Pc7jGIiijZJHeyM7j0ukB0Yv8Kc0_vcIh7O8ac_2Na2oJ-xJ3GUmwRkWozg8esZaTmy_fu2VxRdkiLM_z2GhM7IMLQTrug2S4H8ARIR1SaO024Hviyudj5LneNNXhwx0W9CEycGZZyUVd4Rhw7YP5YQ9VD4B-Awo6ZSx2KieBKZHrX4kqBYAeC6"
                />
              </div>
              <h3 className="font-headline font-bold text-primary text-2xl mb-4">Direct Trust</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Transparency is our cornerstone. No hidden charges, no intermediaries, just direct value. We build relationships on a foundation of absolute clarity.
              </p>
            </div>
            <div className="group">
              <div className="mb-8 overflow-hidden">
                <img
                  alt="Legacy Focus"
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAN22K4HWeFJHFKl3EYRhXhSlcVcp1Uni-ljRc8pXbPHwGyfzsQuuxBjZpXIp2FeRLbPIb4cSu-i9-wNoQ8AQVQcxicrt4cRX5KFaS3v6eVAcMwzx7i4BACGe4hqBMV_zl0wJ5J_mDB8mAT-K-kogsnY_YyZ33aFIIMwiT4oSSCyAtYIy7Ubxn6c8EzHQ6-F_YagHpfsDBcmACBwoDEJval14r9o40AXjiNG2FXlEHLWhpPNfVcSoKYd68j5dYxHD-anhIxtMSweanQ"
                />
              </div>
              <h3 className="font-headline font-bold text-primary text-2xl mb-4">Legacy Focus</h3>
              <p className="text-on-surface-variant leading-relaxed">
                We don't just sell square footage; we facilitate the transition of generational legacies. Our homes are stages for the stories yet to be written.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions — Mobile (Bento Style) */}
      <section className="py-24 px-6 max-w-7xl mx-auto md:hidden">
        <div className="grid grid-cols-1 gap-8">
          <div className="p-10 bg-surface-container-lowest rounded-lg border border-outline-variant/10">
            <span className="material-symbols-outlined text-secondary mb-6 text-3xl block">auto_awesome</span>
            <h4 className="font-headline font-bold text-xl mb-4 text-primary">Curated Listings</h4>
            <p className="text-on-surface-variant leading-relaxed">Every property—from corporate offices to penthouse rentals—is hand-selected to ensure excellence.</p>
          </div>
          <div className="p-10 bg-primary text-white rounded-lg shadow-xl">
            <span className="material-symbols-outlined text-secondary-container mb-6 text-3xl block">lock</span>
            <h4 className="font-headline font-bold text-xl mb-4">Direct Trust</h4>
            <p className="text-white/70 leading-relaxed">Transparency is our cornerstone. No brokerage for owners, no hidden charges, just direct value for all.</p>
          </div>
          <div className="p-10 bg-surface-container-lowest rounded-lg border border-outline-variant/10">
            <span className="material-symbols-outlined text-secondary mb-6 text-3xl block">history_edu</span>
            <h4 className="font-headline font-bold text-xl mb-4 text-primary">Legacy Focus</h4>
            <p className="text-on-surface-variant leading-relaxed">We don't just list square footage; we facilitate the transition of generational commercial and residential legacies.</p>
          </div>
        </div>
      </section>

      {/* Sellers Section — Desktop */}
      <section className="bg-surface-container-low py-32 overflow-hidden relative hidden md:block">
        <div className="max-w-[1920px] mx-auto px-12 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative">
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-secondary-container/10 rounded-full blur-3xl" />
            <h2 className="font-headline font-extrabold text-primary text-[2.75rem] leading-tight mb-6">
              Want to Sell or Rent your property?
            </h2>
            <div className="inline-block bg-secondary text-on-secondary px-4 py-1 mb-6 font-headline font-bold text-xs uppercase tracking-widest">
              Free listing for owners
            </div>
            <p className="text-on-surface-variant text-lg mb-12 max-w-lg leading-relaxed">
              Connect directly with our curation experts to list your premium estate, flat, or commercial property in our exclusive legacy collection. We ensure your home reaches the right successors.
            </p>
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <span className="material-symbols-outlined text-white">call</span>
                </div>
                <div>
                  <p className="text-xs font-headline font-bold text-secondary uppercase tracking-widest">Call Our Concierge</p>
                  <p className="text-2xl font-headline font-extrabold text-primary">+91-9769226107</p>
                </div>
              </div>
              <div className="mt-4">
                <button className="bg-primary text-on-primary px-10 py-4 font-headline font-bold uppercase tracking-widest rounded-DEFAULT hover:bg-primary/90 transition-all">
                  Inquire Now
                </button>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="grid grid-cols-2 gap-4">
              <img
                alt="Interior"
                className="w-full h-80 object-cover mt-12"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4ELthF8MOaHSXzxWcKQnO4FRUX3fzjiCc74ylhCEl2bmqBd827MhoLwgljAv74gDhgDnSAbZz7qu3kKD5KrUtdz7pIShfMh1YcnYbjxooQ50Mjnz6TKMKa0m0jW14_h7xLShDgekJMqmne1kwmxd8MA9pOE_0t2GoM2yR-jWfD1fbZEhvGQtfQIVMLs4ZA4ILNCqJg8r7YSiaQrnlSdAfIKlHmcwCFlbN--7TroRNscC8084HlpifoTNH-kJXVpem1FE6WIw8Fvwi"
              />
              <img
                alt="Estate Detail"
                className="w-full h-80 object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDCgib41H_Q9LySkKPomsQS_RXT73CsT7Pqn5EslCWLMYt5aYDHHOfaoVVKtkAS1mwa5HssycJmKmuvwvpNxHY75wDMCa9D1WUUeeOzRl-AynLp0JW29pOacmkr1D2opkard4ZHBheOMwX4WhokgqJXt-hgaNM_xR_Texn61ZXn9N8OblMGB0J93v3W5NLkNdWXOJ8anuUQmZ2P_eDRVIOowAw76mL2GQKjgBgQ89N5oGR1nb65EDqLDMT3DYHKfyDROC6P3E1dLjD"
              />
            </div>
            <div className="absolute inset-0 border-2 border-secondary/20 translate-x-8 translate-y-8 -z-10 pointer-events-none" />
          </div>
        </div>
      </section>

      {/* Seller CTA — Mobile */}
      <section className="py-24 bg-surface-container-low border-y border-outline-variant/10 md:hidden">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="h-px w-8 bg-secondary block" />
            <span className="text-secondary font-headline font-bold uppercase tracking-widest text-xs">For Property Owners</span>
            <span className="h-px w-8 bg-secondary block" />
          </div>
          <h3 className="font-headline text-3xl font-bold text-primary mb-4">Want to Sell or Rent your property?</h3>
          <p className="text-secondary font-headline font-bold mb-8 text-lg uppercase tracking-wide">Free listing for owners.</p>
          <p className="text-on-surface-variant mb-10 text-lg max-w-xl mx-auto leading-relaxed">
            Connect directly with our curation experts to list your premium estate—commercial, rental, or residential—in our exclusive legacy collection.
          </p>
          <a
            href="tel:+919769226107"
            className="inline-flex items-center gap-3 bg-secondary-container/20 text-on-secondary-container px-8 py-5 rounded-full font-headline font-extrabold text-xl hover:bg-secondary-container/30 transition-colors shadow-sm"
          >
            <span className="material-symbols-outlined">call</span>
            +91-9769226107
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-12 bg-[#f3f3f8] bg-surface-container-low font-body text-sm tracking-wide opacity-80">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-12 gap-6 max-w-[1920px] mx-auto text-[#000d22]">
          <div className="font-headline font-extrabold tracking-tighter text-xl">HIRANANDANI</div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            <a href="#" className="text-[#191c1f] hover:underline hover:text-[#775a19] transition-all">Privacy Policy</a>
            <a href="#" className="text-[#191c1f] hover:underline hover:text-[#775a19] transition-all">Terms of Service</a>
            <a href="tel:+919769226107" className="text-[#191c1f] hover:underline hover:text-[#775a19] transition-all">
              Seller Support: +91-9769226107
            </a>
          </div>
          <p className="text-center md:text-right text-xs md:text-sm">
            © 2024 Hiranandani Properties. A Legacy of Excellence.
          </p>
        </div>
      </footer>

    </div>
  )
}
