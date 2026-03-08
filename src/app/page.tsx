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
              Select the apps that distract you most — Instagram, TikTok, games, news, anything.
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#161616] text-lg font-bold text-amber-400">
              2
            </div>
            <h3 className="text-[14px] font-semibold">A prayer appears</h3>
            <p className="mt-2 text-[12px] leading-[1.5] font-normal text-[#888]">
              Open a blocked app and PrayGuard shows a guided prayer matched to your mood — with scripture to center your heart.
            </p>
          </div>
          <div className="text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#161616] text-lg font-bold text-amber-400">
              3
            </div>
            <h3 className="text-[14px] font-semibold">Pray and unlock</h3>
            <p className="mt-2 text-[12px] leading-[1.5] font-normal text-[#888]">
              Complete a 2-minute prayer and your apps unlock. The longer you pray, the longer they stay unlocked.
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
              <h3 className="text-[13px] font-semibold">App Guarding</h3>
              <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                Uses iOS Screen Time to block apps you choose. Real system-level
                blocking — no workarounds.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-[#161616] p-7 sm:col-span-2 sm:h-[338px]">
            <div>
              <h2 className="text-[28px] font-extrabold leading-[1.1] sm:text-[34px]">
                Mood-based
                <br />
                guided prayers
              </h2>
              <p className="mt-3 max-w-xs text-[13px] leading-[1.5] font-normal text-[#888]">
                Choose how you feel — anxious, grateful, weary, joyful, angry,
                lonely, hopeful, or lost. Get AI-personalized prayers matched to
                your mood, plus 40+ curated fallback prayers across 6
                categories. Each includes scripture and haptic feedback when
                complete.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Anxious", "Grateful", "Weary", "Joyful", "Angry", "Lonely", "Hopeful", "Lost"].map((mood) => (
                <span
                  key={mood}
                  className="rounded-full border border-[#333] px-3 py-1 text-[11px] text-[#888]"
                >
                  {mood}
                </span>
              ))}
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
                A daily scripture reading required as the second step after
                prayer to unlock apps. Complete the 30-day cycle, then start
                again. Tracks reading streaks and completed cycles with a
                celebration screen at each finish.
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
              <h3 className="text-[13px] font-semibold">Streaks & Goals</h3>
              <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                Daily prayer streak counter. Set goals of 1–5 prayers per day
                and track progress right on the home screen.
              </p>
            </div>
          </div>
        </div>

        {/* Row 3: three small cards */}
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="flex flex-col justify-between rounded-2xl bg-[#161616] p-7 sm:h-[220px]">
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
                  d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-[13px] font-semibold">Quick Unlock</h3>
              <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                In a rush? One-tap &ldquo;I Have Prayed&rdquo; for busy moments
                with configurable unlock duration.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-[#161616] p-7 sm:h-[220px]">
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
              <h3 className="text-[13px] font-semibold">Scroll Nudge</h3>
              <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                After 15, 20, or 30 minutes of scrolling, a gentle nudge
                reminds you to pause and pray again.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-[#161616] p-7 sm:h-[220px]">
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
              <h3 className="text-[13px] font-semibold">Daily Verse</h3>
              <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                A fresh scripture quote on your home screen every day to keep
                the Word front and center.
              </p>
            </div>
          </div>
        </div>

        {/* Row 4: Unlock System + Reminders */}
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl bg-[#161616] p-7 sm:h-[220px]">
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
                  d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-[13px] font-semibold">Unlock System</h3>
              <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                Prayer time earns unlock time with a configurable multiplier.
                Customize quick unlock duration, prayer multiplier, and max
                unlock cap.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-[#161616] p-7 sm:h-[220px]">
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
                  d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0M13.5 3H12m0 0h-1.5M12 3v1.5"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-[13px] font-semibold">Prayer Reminders</h3>
              <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                Daily notification at your chosen time. 7 time slots from 6 AM
                to 9 PM to gently nudge you into prayer.
              </p>
            </div>
          </div>
        </div>

        {/* Premium Features Banner */}
        <div className="mt-12">
          <h2 className="mb-6 text-center text-[22px] font-bold tracking-tight">
            Premium features
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl border border-amber-500/20 bg-[#161616] p-7 sm:h-[260px]">
              <div className="mb-6">
                <svg
                  className="h-8 w-8 text-amber-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-[13px] font-semibold">Loved Ones Prayer Lists</h3>
                <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                  Add people you want to pray for with a name and prayer note.
                  They appear during your guided prayer flow. Tracks when you
                  last prayed for each person.
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-amber-500/20 bg-[#161616] p-7 sm:h-[260px]">
              <div className="mb-6">
                <svg
                  className="h-8 w-8 text-amber-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-[13px] font-semibold">Prayer Journey Analytics</h3>
                <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                  Weekly bar charts, monthly heatmap calendar, unlockable
                  milestones. See total prayers, minutes prayed, and your
                  longest streak at a glance.
                </p>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-amber-500/20 bg-[#161616] p-7 sm:h-[260px]">
              <div className="mb-6">
                <svg
                  className="h-8 w-8 text-amber-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-[13px] font-semibold">Customization</h3>
                <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                  Tune your experience — quick unlock duration, prayer
                  multiplier, max unlock cap, default prayer type, and default
                  unlock mode.
                </p>
              </div>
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
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
            <h3 className="text-[13px] font-semibold text-[#888]">Monthly</h3>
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
                Full guided prayer library
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Topical prayers
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Loved ones prayer lists
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Custom unlock durations
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Detailed analytics
              </li>
            </ul>
          </div>
          {/* Yearly */}
          <div className="relative rounded-2xl border border-amber-500/40 bg-[#161616] p-7">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber-500 px-3 py-0.5 text-[11px] font-semibold text-black">
              Save 33%
            </span>
            <h3 className="text-[13px] font-semibold text-[#888]">Yearly</h3>
            <p className="mt-2 text-[28px] font-extrabold">
              $39.99<span className="text-[14px] font-normal text-[#888]">/yr</span>
            </p>
            <ul className="mt-6 space-y-3 text-[12px] leading-[1.5] text-[#888]">
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Everything in Monthly
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                $3.33/mo — save $20/year
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Emergency bypass
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-0.5 text-amber-400">&#10003;</span>
                Priority support
              </li>
            </ul>
          </div>
          {/* Lifetime */}
          <div className="rounded-2xl border border-[#222] bg-[#161616] p-7">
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
