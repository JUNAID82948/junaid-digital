import { Link } from 'react-router-dom'

const services = [
  {
    number: '01',
    title: 'Full-Stack Web Development',
    description:
      'Modern, responsive web applications built with reliable frontend and backend technologies.',
    icon: '⌘',
  },
  {
    number: '02',
    title: 'Custom Software Development',
    description:
      'Purpose-built software solutions designed around your business needs and workflows.',
    icon: '⚙',
  },
  {
    number: '03',
    title: 'AI & Machine Learning',
    description:
      'Intelligent solutions that use AI and machine learning to solve practical problems.',
    icon: '✳',
  },
  {
    number: '04',
    title: 'Business Process Automation',
    description:
      'Streamline repetitive tasks and improve workflows through thoughtful automation.',
    icon: '↗',
  },
  {
    number: '05',
    title: 'E-commerce Development',
    description:
      'Online shopping experiences with practical features for modern businesses.',
    icon: '◇',
  },
  {
    number: '06',
    title: 'SaaS Application Development',
    description:
      'Scalable software application experiences built to support evolving product needs.',
    icon: '▣',
  },
]

function ServicesPreview() {
  return (
    <section className="bg-[#0D0B1D] px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-[#A78BFA]">
              WHAT WE DO
            </p>

            <h2 className="max-w-2xl font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">
              Digital solutions built around
              <span className="text-[#A78BFA]"> your needs.</span>
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-[#A1A1AA]">
              From web applications to intelligent software, we focus on
              building useful digital products for real-world challenges.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#A78BFA] transition-colors hover:text-white"
          >
            Explore All Services <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className="group rounded-2xl border border-white/10 bg-[#17152B] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/60"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#7C3AED]/30 bg-[#7C3AED]/10 text-2xl text-[#A78BFA]">
                  {service.icon}
                </span>

                <span className="text-sm font-medium tracking-widest text-white/30">
                  {service.number}
                </span>
              </div>

              <h3 className="mb-4 font-heading text-xl font-semibold text-white">
                {service.title}
              </h3>

              <p className="text-sm leading-7 text-[#A1A1AA]">
                {service.description}
              </p>

              <Link
                to="/services"
                className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#A78BFA] transition-all group-hover:gap-3"
              >
                Learn More <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesPreview
