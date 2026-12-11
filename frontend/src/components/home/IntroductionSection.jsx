import { Link } from 'react-router-dom'

function IntroductionSection() {
  return (
    <section className="bg-[#080817] px-6 py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">

        {/* Introduction */}
        <div>
          <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-[#A78BFA]">
            WHO WE ARE
          </p>

          <h2 className="max-w-xl font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">
            Technology that turns ideas into
            <span className="text-[#A78BFA]"> meaningful solutions.</span>
          </h2>

          <p className="mt-7 max-w-xl text-base leading-8 text-[#A1A1AA]">
            JUNAID DIGITAL is an emerging software development studio
            focused on building modern web applications, custom software
            and AI-powered digital solutions.
          </p>

          <p className="mt-5 max-w-xl text-base leading-8 text-[#A1A1AA]">
            We believe technology should solve real problems, simplify
            workflows and create useful experiences for businesses and
            their customers.
          </p>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#A78BFA] transition-colors hover:text-white"
          >
            Discover More About Us
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Mission and Approach */}
        <div className="grid gap-5 sm:grid-cols-2">

          <article className="rounded-2xl border border-white/10 bg-[#17152B] p-7 transition-colors hover:border-[#7C3AED]/50">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#7C3AED]/20 text-2xl text-[#A78BFA]">
              ◈
            </div>

            <h3 className="text-xl font-semibold text-white">
              Our Mission
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#A1A1AA]">
              Build practical digital products that help solve business
              challenges through thoughtful software and technology.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-[#17152B] p-7 transition-colors hover:border-[#7C3AED]/50">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#7C3AED]/20 text-2xl text-[#A78BFA]">
              ✦
            </div>

            <h3 className="text-xl font-semibold text-white">
              Our Approach
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#A1A1AA]">
              Understand the problem, plan the right solution, build
              carefully and continuously improve the product.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-[#17152B] p-7 transition-colors hover:border-[#7C3AED]/50 sm:col-span-2">
            <p className="text-sm font-semibold tracking-widest text-[#A78BFA]">
              WHAT WE FOCUS ON
            </p>

            <h3 className="mt-4 text-2xl font-semibold text-white">
              Software built around real-world needs.
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#A1A1AA]">
              Full-stack web development, custom software, AI and
              machine learning solutions, and business process automation.
            </p>
          </article>

        </div>
      </div>
    </section>
  )
}

export default IntroductionSection
