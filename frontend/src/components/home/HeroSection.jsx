import { Link } from 'react-router-dom'

function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#080817]">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#7C3AED]/10 blur-[120px]"
      />

      <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-8">

        {/* Hero Content */}
        <div>
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#A78BFA]/20 bg-[#17152B] px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#A78BFA]" />

            <span className="text-xs font-medium tracking-wide text-[#C4B5FD] sm:text-sm">
              SOFTWARE DEVELOPMENT STUDIO
            </span>
          </div>

          <h1 className="max-w-2xl font-heading text-5xl font-bold leading-[1.12] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Building
            <span className="block text-[#A78BFA]">
              Intelligent
            </span>
            Digital Products
            <span className="block">for a Smarter World.</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-[#A1A1AA] sm:text-lg">
            We build modern web applications, custom software and
            AI-powered solutions that help businesses move forward.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/quote"
              className="inline-flex items-center justify-center rounded-lg bg-[#7C3AED] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#6D28D9]"
            >
              Get a Quote
              <span className="ml-3" aria-hidden="true">→</span>
            </Link>

            <Link
              to="/projects"
              className="inline-flex items-center justify-center rounded-lg border border-white/15 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#A78BFA] hover:bg-[#17152B]"
            >
              Explore Our Work
            </Link>
          </div>

          <p className="mt-10 text-sm text-[#71717A]">
            Full-Stack Development
            <span className="mx-3 text-[#7C3AED]">•</span>
            AI Solutions
            <span className="mx-3 text-[#7C3AED]">•</span>
            Custom Software
          </p>
        </div>

        {/* Visual Element */}
        <div className="relative mx-auto w-full max-w-lg">
          <div className="absolute inset-0 rounded-3xl bg-[#7C3AED]/10 blur-3xl" />

          <div className="relative rounded-3xl border border-white/10 bg-[#17152B]/80 p-6 shadow-2xl backdrop-blur-xl sm:p-9">

            <div className="mb-10 flex items-center justify-between">
              <div>
                <p className="text-sm text-[#A1A1AA]">
                  JUNAID DIGITAL
                </p>

                <h2 className="mt-2 text-xl font-semibold text-white">
                  Digital Innovation
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#7C3AED]/20 text-2xl text-[#A78BFA]">
                ✦
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-[#080817] p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-white">
                    Web Development
                  </span>
                  <span className="text-[#A78BFA]">01</span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-4/5 rounded-full bg-[#7C3AED]" />
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#080817] p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-white">
                    AI & Machine Learning
                  </span>
                  <span className="text-[#A78BFA]">02</span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-3/5 rounded-full bg-[#A78BFA]" />
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#080817] p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-white">
                    Custom Software
                  </span>
                  <span className="text-[#A78BFA]">03</span>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-5/6 rounded-full bg-[#7C3AED]" />
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-center text-sm leading-7 text-[#A1A1AA]">
                Turning ideas into intelligent digital experiences.
              </p>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 -z-10 h-32 w-32 rounded-full border border-[#7C3AED]/30" />
        </div>

      </div>
    </section>
  )
}

export default HeroSection
