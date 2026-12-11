import { Link } from 'react-router-dom'

function HomeCTA() {
  return (
    <section className="bg-[#0D0B1D] px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#7C3AED]/30 bg-gradient-to-br from-[#21183B] via-[#17152B] to-[#080817] px-7 py-16 text-center sm:px-12 lg:py-24">
        <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-[#A78BFA]">
          LET'S BUILD SOMETHING
        </p>

        <h2 className="mx-auto max-w-3xl font-heading text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          Have an idea?
          <span className="block text-[#A78BFA]">
            Let's make it happen.
          </span>
        </h2>

        <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#A1A1AA]">
          Whether you need a modern website, custom software or an
          AI-powered solution, let's discuss how we can turn your idea
          into a valuable digital product.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/quote"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7C3AED] px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-[#6D28D9]"
          >
            Start Your Project <span aria-hidden="true">→</span>
          </Link>

          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-xl border border-white/15 px-8 py-4 text-sm font-semibold text-white transition-colors hover:border-[#A78BFA] hover:text-[#A78BFA]"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HomeCTA
