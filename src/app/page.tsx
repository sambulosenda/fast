export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Nav */}
      <div className="sticky top-0 z-50 px-6 pt-4">
        <nav className="mx-auto flex max-w-4xl items-center justify-between rounded-full bg-[#1a1a1a] px-5 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500">
              <svg
                className="h-4 w-4 text-white"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                />
              </svg>
            </div>
            <span className="text-[14px] font-semibold">PrayGuard</span>
          </div>
          <div className="hidden items-center gap-6 text-[14px] font-normal text-[#999] sm:flex">
            <a href="#how-it-works" className="transition-colors hover:text-white">
              How It Works
            </a>
            <a href="#features" className="transition-colors hover:text-white">
              Features
            </a>
            <a
              href="#testimonials"
              className="transition-colors hover:text-white"
            >
              Testimonials
            </a>
            <a href="#pricing" className="transition-colors hover:text-white">
              Pricing
            </a>
          </div>
          <a
            href="https://apps.apple.com/us/app/gracelock-prayer-lock-app/id6757086543"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
          >
            <AppleLogo className="h-3.5 w-3.5" />
            Download
          </a>
        </nav>
      </div>

      {/* Hero */}
      <section className="relative mx-auto max-w-4xl overflow-hidden px-6 pt-20 pb-0">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-center md:gap-16 md:text-left">
          {/* Left content */}
          <div className="flex max-w-sm flex-col items-center md:items-start md:pt-4">
            {/* Rating Badge */}
            <div className="mb-6 flex flex-col items-center md:items-start">
              <div className="flex h-[72px] w-[72px] flex-col items-center justify-center rounded-full border border-[#333]">
                <div className="flex gap-0.5 text-[8px] text-amber-400">
                  <span>&#9733;</span>
                  <span>&#9733;</span>
                  <span>&#9733;</span>
                  <span>&#9733;</span>
                  <span>&#9733;</span>
                </div>
                <span className="text-lg font-bold leading-tight">4.9</span>
              </div>
              <p className="mt-1 text-[10px] text-[#555]">worldwide rating</p>
            </div>

            <h1 className="text-[40px] font-extrabold leading-[1.05] tracking-tight sm:text-[52px]">
              Pray Before
              <br />
              You Scroll
            </h1>
            <p className="mt-4 max-w-[320px] text-[14px] leading-[1.6] font-normal text-[#888]">
              PrayGuard locks your distracting apps until you complete a
              2-minute guided prayer and daily scripture reading. Build a real
              prayer habit, one unlock at a time.
            </p>
            <a
              href="https://apps.apple.com/us/app/gracelock-prayer-lock-app/id6757086543"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 mb-16 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              <AppleLogo className="h-4 w-4" />
              Download Free
            </a>
          </div>

          {/* Video */}
          <div className="relative flex-shrink-0">
            <video
              className="h-[650px] w-auto rounded-[2rem]"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="https://pub-d1cf84475ca944489623b13d2475f154.r2.dev/demo.mov" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="text-center text-[22px] font-bold tracking-tight">
          How it works
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#161616] text-lg font-bold text-amber-400">
              1
            </div>
            <h3 className="text-[14px] font-semibold">Choose your apps</h3>
            <p className="mt-2 text-[12px] leading-[1.5] font-normal text-[#888]">
              Select the apps that distract you most — social media, games, news, anything.
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#161616] text-lg font-bold text-amber-400">
              2
            </div>
            <h3 className="text-[14px] font-semibold">A prayer appears</h3>
            <p className="mt-2 text-[12px] leading-[1.5] font-normal text-[#888]">
              When you try to open a blocked app, PrayGuard shows a guided prayer with scripture to center your heart.
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#161616] text-lg font-bold text-amber-400">
              3
            </div>
            <h3 className="text-[14px] font-semibold">Pray and unlock</h3>
            <p className="mt-2 text-[12px] leading-[1.5] font-normal text-[#888]">
              Complete a 2-minute prayer and your apps unlock. Every minute of prayer gives you 15 minutes of access.
            </p>
          </div>
        </div>
      </section>

      {/* Features - Bento Grid */}
      <section id="features" className="mx-auto max-w-4xl px-6 py-20">
        {/* Row 1: small + large */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="flex flex-col justify-between rounded-2xl bg-[#161616] p-7 sm:col-span-1 sm:h-[338px]">
            <div className="mb-16 text-2xl">
              <svg
                className="h-8 w-8 text-[#888]"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-[13px] font-semibold">App Blocking</h3>
              <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                Uses iOS Screen Time to block apps you choose. They stay locked
                until you pray — no workarounds.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-[#161616] p-7 sm:col-span-2 sm:h-[338px]">
            <div>
              <h2 className="text-[28px] font-extrabold leading-[1.1] sm:text-[34px]">
                30 guided
                <br />
                prayers
              </h2>
              <p className="mt-3 max-w-xs text-[13px] leading-[1.5] font-normal text-[#888]">
                Choose from guided or topical prayers across 6 categories —
                morning, evening, gratitude, strength, peace, and general. Each
                includes a prompt, scripture passage, and reflection.
              </p>
            </div>
          </div>
        </div>

        {/* Row 2: large + small */}
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="flex flex-col justify-between rounded-2xl bg-[#161616] p-7 sm:col-span-2 sm:h-[338px]">
            <div>
              <h2 className="text-[28px] font-extrabold leading-[1.1] sm:text-[34px]">
                30-day Bible
                <br />
                reading plan
              </h2>
              <p className="mt-3 max-w-xs text-[13px] leading-[1.5] font-normal text-[#888]">
                A daily scripture reading that pairs with your prayer to unlock
                apps. Complete the 30-day cycle, then start again — building a
                consistent habit of time in the Word.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-[#161616] p-7 sm:col-span-1 sm:h-[338px]">
            <div className="mb-16">
              <svg
                className="h-8 w-8 text-[#888]"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1.001A3.75 3.75 0 0012 18z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-[13px] font-semibold">Prayer streaks</h3>
              <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                Track your daily prayer streak, set goals of 1–5 prayers per
                day, and watch your habit grow over time.
              </p>
            </div>
          </div>
        </div>

        {/* Row 3: two small cards */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl bg-[#161616] p-7 sm:h-[200px]">
            <div className="mb-6">
              <svg
                className="h-8 w-8 text-[#888]"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-[13px] font-semibold">Scroll nudge</h3>
              <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                After 15, 20, or 30 minutes of scrolling, get a gentle nudge to
                pray again. Configurable in settings.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-[#161616] p-7 sm:h-[200px]">
            <div className="mb-6">
              <svg
                className="h-8 w-8 text-[#888]"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-[13px] font-semibold">Daily verse</h3>
              <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                A fresh verse on your home screen every day to keep scripture
                front and center.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="text-[22px] font-bold tracking-tight">
          What people are saying
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <TestimonialCard
            stars={5}
            quote="This app has genuinely changed my daily routine. Instead of mindlessly scrolling, I start with prayer."
            author="Sarah M."
          />
          <TestimonialCard
            stars={5}
            quote="Simple, beautiful, and effective. My screen time is down and my prayer life has never been stronger."
            author="James K."
          />
          <TestimonialCard
            stars={5}
            quote="I love that it doesn't collect any data. Finally an app that respects my privacy and helps me grow spiritually."
            author="Maria L."
          />
          <TestimonialCard
            stars={5}
            quote="The guided prayers are wonderful. Short enough to not feel burdensome, deep enough to be meaningful."
            author="David R."
          />
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-4xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-[22px] font-bold tracking-tight">
            Simple pricing
          </h2>
          <p className="mt-3 text-[14px] font-normal text-[#888]">
            Free to start. Upgrade to unlock the full experience.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {/* Free */}
          <div className="rounded-2xl border border-[#222] bg-[#161616] p-7">
            <h3 className="text-[13px] font-semibold text-[#888]">Free</h3>
            <p className="mt-2 text-[28px] font-extrabold">$0</p>
            <ul className="mt-6 space-y-3 text-[12px] leading-[1.5] text-[#888]">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Block up to 3 apps
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                1 guided prayer per day
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                30-day Bible reading plan
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Daily verse &amp; streaks
              </li>
            </ul>
          </div>
          {/* Monthly */}
          <div className="rounded-2xl border border-[#222] bg-[#161616] p-7">
            <h3 className="text-[13px] font-semibold text-[#888]">Premium</h3>
            <p className="mt-2 text-[28px] font-extrabold">
              $4.99<span className="text-[14px] font-normal text-[#888]">/mo</span>
            </p>
            <ul className="mt-6 space-y-3 text-[12px] leading-[1.5] text-[#888]">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Unlimited app blocking
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Full prayer library (30 prayers)
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Topical prayers (6 categories)
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Custom unlock duration
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Detailed analytics
              </li>
            </ul>
          </div>
          {/* Lifetime */}
          <div className="relative rounded-2xl border border-amber-500/40 bg-[#161616] p-7">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-500 px-3 py-0.5 text-[11px] font-semibold text-black">
              Best Value
            </span>
            <h3 className="text-[13px] font-semibold text-[#888]">Lifetime</h3>
            <p className="mt-2 text-[28px] font-extrabold">
              $99.99<span className="text-[14px] font-normal text-[#888]"> once</span>
            </p>
            <ul className="mt-6 space-y-3 text-[12px] leading-[1.5] text-[#888]">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Everything in Premium
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Pay once, keep forever
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                All future updates included
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Priority support
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Values / Privacy */}
      <section id="privacy" className="mx-auto max-w-4xl px-6 py-20">
        <div className="grid gap-12 text-center sm:grid-cols-3">
          <div>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#161616]">
              <svg
                className="h-6 w-6 text-[#888]"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                />
              </svg>
            </div>
            <h3 className="text-[13px] font-semibold">Private by design</h3>
            <p className="mt-2 text-[12px] leading-[1.5] font-normal text-[#888]">
              No data collection. No accounts. Your prayers stay between you and
              God.
            </p>
          </div>
          <div>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#161616]">
              <svg
                className="h-6 w-6 text-[#888]"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z"
                />
              </svg>
            </div>
            <h3 className="text-[13px] font-semibold">Works offline</h3>
            <p className="mt-2 text-[12px] leading-[1.5] font-normal text-[#888]">
              All prayers and content stored locally. No internet required to
              pray.
            </p>
          </div>
          <div>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#161616]">
              <svg
                className="h-6 w-6 text-[#888]"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                />
              </svg>
            </div>
            <h3 className="text-[13px] font-semibold">Built on Screen Time</h3>
            <p className="mt-2 text-[12px] leading-[1.5] font-normal text-[#888]">
              Uses Apple&apos;s native Screen Time API. Real blocking, no
              workarounds.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 pt-10 pb-40 text-center">
        <p className="text-[14px] italic text-[#555]">
          &ldquo;Guard your heart, for everything you do flows from it.&rdquo;
        </p>
        <p className="mt-1 text-[12px] text-[#444]">— Proverbs 4:23</p>
        <h2 className="mt-8 text-[28px] font-bold tracking-tight sm:text-[34px]">
          Start your prayer habit today
        </h2>
        <p className="mt-4 text-[14px] font-normal text-[#888]">
          Free to download. Transform your screen time into prayer time.
        </p>
        <a
          href="https://apps.apple.com/us/app/gracelock-prayer-lock-app/id6757086543"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-opacity hover:opacity-90"
        >
          <AppleLogo className="h-4 w-4" />
          Download Free
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1a1a1a] px-6 py-8 text-center text-xs text-[#555]">
        <p>
          &copy; {new Date().getFullYear()} PrayGuard. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

function AppleLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 814 1000" fill="currentColor">
      <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57.8-155.5-127.4c-58.5-81.5-105.9-207.6-105.9-328.1 0-193.5 125.9-296 249.7-296 65.9 0 120.9 43.2 162.1 43.2 39.2 0 100.2-45.8 175.1-45.8 28.3 0 130.1 2.6 197.1 99.4zm-234-182.4c31.2-36.9 53.4-88.1 53.4-139.3 0-7.1-.6-14.3-1.9-20.1-50.9 1.9-110.9 33.9-147.1 76.5-27 30.5-55.3 81.4-55.3 133.4 0 7.8.6 15.6 1.3 18.1 2.6.6 6.4 1.3 10.2 1.3 45.8-.1 103.4-30.6 139.4-69.9z" />
    </svg>
  );
}

function TestimonialCard({
  stars,
  quote,
  author,
}: {
  stars: number;
  quote: string;
  author: string;
}) {
  return (
    <div>
      <div className="flex gap-0.5 text-sm text-amber-400">
        {Array.from({ length: stars }).map((_, i) => (
          <span key={i}>&#9733;</span>
        ))}
      </div>
      <p className="mt-2 text-[13px] leading-[1.5] font-normal text-[#ccc]">
        &ldquo;{quote}&rdquo;
      </p>
      <p className="mt-2 text-xs text-[#666]">{author}</p>
    </div>
  );
}
