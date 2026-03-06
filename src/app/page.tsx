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
            <a href="#features" className="transition-colors hover:text-white">
              Features
            </a>
            <a
              href="#testimonials"
              className="transition-colors hover:text-white"
            >
              Testimonials
            </a>
            <a href="#privacy" className="transition-colors hover:text-white">
              Privacy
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
              PrayGuard blocks distracting apps until you complete a guided
              prayer. Pause, pray, and refocus on what matters.
            </p>
            <a
              href="https://apps.apple.com/us/app/gracelock-prayer-lock-app/id6757086543"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 mb-16 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition-opacity hover:opacity-90"
            >
              <AppleLogo className="h-4 w-4" />
              Download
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
              <h3 className="text-[13px] font-semibold">App Locking</h3>
              <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                Choose which apps to guard — social media, games, news. They
                stay locked until you pray.
              </p>
            </div>
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-[#161616] p-7 sm:col-span-2 sm:h-[338px]">
            <div>
              <h2 className="text-[28px] font-extrabold leading-[1.1] sm:text-[34px]">
                Guided
                <br />
                prayers
              </h2>
              <p className="mt-3 max-w-xs text-[13px] leading-[1.5] font-normal text-[#888]">
                Thoughtful 2-minute prayers paired with scripture passages to
                center your heart and mind.
              </p>
            </div>
          </div>
        </div>

        {/* Row 2: large + small */}
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div className="flex flex-col justify-between rounded-2xl bg-[#161616] p-7 sm:col-span-2 sm:h-[338px]">
            <div>
              <h2 className="text-[28px] font-extrabold leading-[1.1] sm:text-[34px]">
                Daily
                <br />
                devotionals
              </h2>
              <p className="mt-3 max-w-xs text-[13px] leading-[1.5] font-normal text-[#888]">
                Fresh scripture and devotional content delivered to you every
                day to deepen your walk.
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
                  d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-[13px] font-semibold">Prayer journal</h3>
              <p className="mt-1.5 text-[12px] leading-[1.5] font-normal text-[#888]">
                Capture your thoughts, reflections, and answered prayers in one
                place.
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
              No data collection. Your prayers stay between you and God.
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
            <h3 className="text-[13px] font-semibold">No sign-up required</h3>
            <p className="mt-2 text-[12px] leading-[1.5] font-normal text-[#888]">
              Start praying immediately. No accounts, no friction.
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <h3 className="text-[13px] font-semibold">Distraction-free</h3>
            <p className="mt-2 text-[12px] leading-[1.5] font-normal text-[#888]">
              A clean, minimal experience focused solely on prayer.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-6 pt-10 pb-40 text-center">
        <h2 className="text-[28px] font-bold tracking-tight sm:text-[34px]">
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
          Download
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
