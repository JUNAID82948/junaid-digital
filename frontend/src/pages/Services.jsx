import { Link } from 'react-router-dom'

const services = [
  {
    number: '01',
    icon: '⌘',
    title: 'Full-Stack Web Development',
    description:
      'Modern, responsive web applications built with thoughtful frontend experiences and structured backend development.',
    includes: [
      'Responsive website and application interfaces',
      'Frontend and backend development',
      'API integration and application logic',
      'Database-connected applications',
      'Authentication and user workflows',
    ],
    outcome:
      'A cohesive web application designed around your users, workflows and business requirements.',
  },
  {
    number: '02',
    icon: '⚙',
    title: 'Custom Software Development',
    description:
      'Purpose-built software experiences shaped around specific business requirements, operational needs and workflows.',
    includes: [
      'Business-focused application development',
      'Custom dashboards and management interfaces',
      'Workflow and data management solutions',
      'Application architecture planning',
      'Feature development based on requirements',
    ],
    outcome:
      'Software designed to address your particular requirements instead of forcing your processes into a generic solution.',
  },
  {
    number: '03',
    icon: '✳',
    title: 'AI & Machine Learning',
    description:
      'Practical AI and machine learning concepts for applications that can benefit from intelligent data-driven experiences.',
    includes: [
      'AI-powered application concepts',
      'Machine learning application development',
      'Data-driven application workflows',
      'Intelligent assistance experiences',
      'Integration of suitable AI capabilities',
    ],
    outcome:
      'Thoughtfully applied intelligence that supports a meaningful product use case.',
  },
  {
    number: '04',
    icon: '↗',
    title: 'Business Process Automation',
    description:
      'Streamlined digital workflows that can reduce repetitive manual effort and make everyday processes more organized.',
    includes: [
      'Workflow requirement analysis',
      'Repetitive task automation concepts',
      'Application and API integrations',
      'Automated notifications and actions',
      'Process-oriented software solutions',
    ],
    outcome:
      'More structured workflows with less unnecessary manual coordination.',
  },
  {
    number: '05',
    icon: '◇',
    title: 'E-commerce Development',
    description:
      'Practical online shopping experiences designed around product discovery, customer journeys and business needs.',
    includes: [
      'E-commerce website interfaces',
      'Product and category experiences',
      'Shopping and order workflow design',
      'Customer-facing application features',
      'Business-oriented management interfaces',
    ],
    outcome:
      'An online shopping experience shaped around your products, customers and business model.',
  },
  {
    number: '06',
    icon: '▣',
    title: 'SaaS Application Development',
    description:
      'Software product experiences designed to support organized workflows, user needs and evolving product requirements.',
    includes: [
      'SaaS product planning and architecture',
      'User dashboards and application interfaces',
      'Role-based application concepts',
      'API and database integration',
      'Product improvement and iteration',
    ],
    outcome:
      'A structured software product foundation that can evolve alongside your requirements.',
  },
]

const approach = [
  {
    number: '01',
    title: 'Understand',
    description:
      'We begin by understanding your idea, users, requirements and the problem you want to solve.',
  },
  {
    number: '02',
    title: 'Plan',
    description:
      'We identify the important features, define the scope and consider an appropriate technical direction.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'We develop the product with attention to usability, structure and the requirements agreed upon.',
  },
  {
    number: '04',
    title: 'Refine',
    description:
      'We review the result, test important workflows and identify opportunities for improvement.',
  },
]

const projects = [
  {
    name: 'Smart Dukaan',
    category: 'Business Software',
    description:
      'A hardware shop billing and management project.',
    path: '/projects/smart-dukaan',
  },
  {
    name: 'KRISHI OS',
    category: 'Agriculture Technology',
    description:
      'An agriculture-focused digital platform.',
    path: '/projects/krishi-os',
  },
  {
    name: 'WEDORA',
    category: 'Wedding Management',
    description:
      'A wedding management software project.',
    path: '/projects/wedora',
  },
  {
    name: 'MediCare',
    category: 'Healthcare Application',
    description:
      'A medical appointment application.',
    path: '/projects/medicare',
  },
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-[#A78BFA]">
        {eyebrow}
      </p>

      <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-6 leading-8 text-[#A1A1AA]">
          {description}
        </p>
      )}
    </div>
  )
}

function Services() {
  return (
    <div className="overflow-hidden bg-[#080817] text-white">
      {/* HERO */}
      <section className="relative border-b border-white/10 px-6 py-24 sm:py-32 lg:px-8">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#7C3AED]/20 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-sm font-semibold tracking-[0.25em] text-[#A78BFA]">
            WHAT WE DO / OUR SERVICES
          </p>

          <h1 className="max-w-4xl font-heading text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            Digital solutions built around
            <span className="text-[#A78BFA]"> your vision.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#A1A1AA] sm:text-lg">
            From modern web applications to custom software and AI-powered
            product concepts, we focus on creating useful digital
            experiences around real-world requirements.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="rounded-xl bg-[#7C3AED] px-7 py-3.5 text-sm font-semibold transition hover:bg-[#6D28D9]"
            >
              Discuss Your Project →
            </Link>

            <Link
              to="/projects"
              className="rounded-xl border border-white/20 px-7 py-3.5 text-sm font-semibold transition hover:border-[#A78BFA] hover:text-[#C4B5FD]"
            >
              Explore Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="01 / OUR EXPERTISE"
            title="What we can build together."
            description="Explore our core service areas. Every project begins with understanding your requirements and selecting an appropriate approach."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.number}
                className="group rounded-3xl border border-white/10 bg-[#111023] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/60 sm:p-9"
              >
                <div className="mb-8 flex items-center justify-between">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#7C3AED]/30 bg-[#7C3AED]/10 text-2xl text-[#C4B5FD]">
                    {service.icon}
                  </span>

                  <span className="text-sm tracking-widest text-white/30">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-bold">
                  {service.title}
                </h3>

                <p className="mt-4 leading-8 text-[#A1A1AA]">
                  {service.description}
                </p>

                <div className="mt-8 border-t border-white/10 pt-7">
                  <h4 className="mb-5 text-xs font-semibold tracking-[0.18em] text-[#A78BFA]">
                    AREAS OF FOCUS
                  </h4>

                  <ul className="space-y-3">
                    {service.includes.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-6 text-[#D4D4D8]"
                      >
                        <span className="text-[#A78BFA]">✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 rounded-2xl bg-white/[0.04] p-5">
                  <p className="mb-2 text-xs font-semibold tracking-widest text-[#A78BFA]">
                    THE INTENDED VALUE
                  </p>

                  <p className="text-sm leading-7 text-[#A1A1AA]">
                    {service.outcome}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE HELP */}
      <section className="border-y border-white/10 bg-[#0D0B1D] px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="02 / OUR APPROACH"
            title="Technology should serve a purpose."
            description="A successful digital product is not just about adding features. It should address a real requirement, provide a useful experience and make sense for the people who use it."
          />

          <div className="space-y-5">
            {[
              'Understand the actual problem before choosing a solution.',
              'Prioritize useful features over unnecessary complexity.',
              'Consider usability, maintainability and product requirements.',
              'Keep room for testing, feedback and future improvement.',
            ].map((item, index) => (
              <div
                key={item}
                className="flex gap-5 rounded-2xl border border-white/10 bg-[#17152B] p-5"
              >
                <span className="font-heading text-lg font-bold text-[#A78BFA]">
                  0{index + 1}
                </span>

                <p className="text-sm leading-7 text-[#D4D4D8]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PROCESS */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="03 / HOW WE WORK"
            title="From an idea to a digital product."
            description="A straightforward development approach that keeps requirements, implementation and product quality connected."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((step) => (
              <article
                key={step.number}
                className="rounded-2xl border border-white/10 bg-[#111023] p-7"
              >
                <span className="text-sm tracking-widest text-[#A78BFA]">
                  STEP {step.number}
                </span>

                <h3 className="mt-6 font-heading text-2xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#A1A1AA]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-9">
            <Link
              to="/process"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#A78BFA] transition hover:text-white"
            >
              Explore Our Process →
            </Link>
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="bg-[#0D0B1D] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="04 / SELECTED WORK"
              title="Ideas represented through projects."
              description="Explore selected projects that demonstrate different product directions and application experiences."
            />

            <Link
              to="/projects"
              className="shrink-0 text-sm font-semibold text-[#A78BFA] transition hover:text-white"
            >
              View All Projects →
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((project, index) => (
              <Link
                key={project.name}
                to={project.path}
                className="group rounded-2xl border border-white/10 bg-[#17152B] p-6 transition hover:-translate-y-1 hover:border-[#7C3AED]/60"
              >
                <span className="text-xs tracking-widest text-[#A78BFA]">
                  PROJECT 0{index + 1}
                </span>

                <h3 className="mt-8 font-heading text-xl font-bold">
                  {project.name}
                </h3>

                <p className="mt-2 text-xs text-[#A78BFA]">
                  {project.category}
                </p>

                <p className="mt-4 min-h-14 text-sm leading-7 text-[#A1A1AA]">
                  {project.description}
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:gap-3">
                  View Project →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#7C3AED]/30 bg-gradient-to-br from-[#17152B] to-[#0D0B1D] px-7 py-16 text-center sm:px-12">
          <p className="text-sm font-semibold tracking-[0.2em] text-[#A78BFA]">
            LET'S BUILD SOMETHING MEANINGFUL
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl font-heading text-3xl font-bold sm:text-5xl">
            Have a project in mind?
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#A1A1AA]">
            Share your idea, requirements or business challenge. Let's
            explore an appropriate digital solution together.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="rounded-xl bg-[#7C3AED] px-7 py-3.5 text-sm font-semibold transition hover:bg-[#6D28D9]"
            >
              Start a Conversation →
            </Link>

            <Link
              to="/quote"
              className="rounded-xl border border-white/20 px-7 py-3.5 text-sm font-semibold transition hover:border-[#A78BFA] hover:text-[#C4B5FD]"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
