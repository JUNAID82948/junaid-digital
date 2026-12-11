import { Link } from 'react-router-dom'

const categories = [
  {
    number: '01',
    title: 'Frontend Development',
    description:
      'Technologies used to build responsive application interfaces and structured frontend experiences.',
    technologies: ['React', 'Vite', 'React Router', 'Axios'],
  },
  {
    number: '02',
    title: 'Backend Development',
    description:
      'Server-side technologies used for application logic, API development and request handling.',
    technologies: ['Node.js', 'Express.js'],
  },
  {
    number: '03',
    title: 'Database & Data Management',
    description:
      'Database technologies used to organize, store and work with application data.',
    technologies: ['MongoDB', 'Mongoose'],
  },
  {
    number: '04',
    title: 'Authentication & Security',
    description:
      'Security-related technologies used for authentication, password protection and application request handling.',
    technologies: [
      'JWT',
      'bcryptjs',
      'Helmet',
      'CORS',
      'express-validator',
      'Rate Limiting',
    ],
  },
  {
    number: '05',
    title: 'Cloud & Deployment',
    description:
      'Cloud services and deployment platforms represented in selected project implementations.',
    technologies: ['Cloudinary', 'Vercel'],
  },
  {
    number: '06',
    title: 'Testing & Quality Assurance',
    description:
      'Testing tools used to check backend behavior and support application reliability.',
    technologies: ['Jest', 'Supertest'],
  },
]

const principles = [
  {
    number: '01',
    title: 'Requirements First',
    description:
      'Technology choices should begin with understanding the product requirements and intended users.',
  },
  {
    number: '02',
    title: 'Right Tool for the Job',
    description:
      'Select technologies according to the problem, project scope and implementation needs.',
  },
  {
    number: '03',
    title: 'Maintainable Architecture',
    description:
      'Consider application structure, readability and future development when making technical decisions.',
  },
  {
    number: '04',
    title: 'Quality & Reliability',
    description:
      'Give attention to security, testing, usability and dependable application behavior.',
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

function Technologies() {
  return (
    <div className="overflow-hidden bg-[#080817] text-white">
      {/* HERO */}
      <section className="relative border-b border-white/10 px-6 py-24 sm:py-32 lg:px-8">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#7C3AED]/20 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-sm font-semibold tracking-[0.25em] text-[#A78BFA]">
            OUR TECHNOLOGY / TECH STACK
          </p>

          <h1 className="max-w-4xl font-heading text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            The technology behind
            <span className="text-[#A78BFA]"> meaningful products.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#A1A1AA] sm:text-lg">
            Explore the technologies represented in our selected project
            implementations, from modern frontend development to backend
            systems, databases, security and testing.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="rounded-xl bg-[#7C3AED] px-7 py-3.5 text-sm font-semibold transition hover:bg-[#6D28D9]"
            >
              Explore Our Projects →
            </Link>

            <Link
              to="/contact"
              className="rounded-xl border border-white/20 px-7 py-3.5 text-sm font-semibold transition hover:border-[#A78BFA] hover:text-[#C4B5FD]"
            >
              Discuss Your Project
            </Link>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY CATEGORIES */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="01 / TECHNOLOGY STACK"
            title="Tools behind our development work."
            description="These technologies are documented in selected project source code and dependencies. The stack used for each project can differ according to its requirements."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {categories.map((category) => (
              <article
                key={category.number}
                className="rounded-3xl border border-white/10 bg-[#111023] p-7 transition duration-300 hover:border-[#7C3AED]/60 sm:p-9"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#A78BFA]">
                    TECHNOLOGY CATEGORY
                  </span>

                  <span className="text-sm tracking-widest text-white/30">
                    {category.number}
                  </span>
                </div>

                <h3 className="font-heading text-2xl font-bold">
                  {category.title}
                </h3>

                <p className="mt-4 text-sm leading-8 text-[#A1A1AA]">
                  {category.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {category.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-xl border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-4 py-2.5 text-sm font-medium text-[#D8CCFF]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 text-sm leading-7 text-[#71717A]">
            Technology lists represent selected verified project work.
            They should not be interpreted as a claim that every technology
            is used in every project.
          </p>
        </div>
      </section>

      {/* TECHNOLOGY PHILOSOPHY */}
      <section className="border-y border-white/10 bg-[#0D0B1D] px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="02 / OUR TECHNOLOGY PHILOSOPHY"
            title="The right technology serves the product."
            description="A strong technical foundation is not about using the largest number of tools. It is about selecting suitable technologies that support the product requirements and its intended experience."
          />

          <div className="space-y-5">
            {[
              'Understand the product requirements before selecting technologies.',
              'Consider the suitability of tools for the project scope.',
              'Keep application architecture organized and maintainable.',
              'Give attention to security, testing and product quality.',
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

      {/* PRINCIPLES */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="03 / ENGINEERING PRINCIPLES"
            title="Technology decisions with purpose."
            description="The tools may change from one project to another, but our approach to making technical decisions stays focused on practical requirements."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((principle) => (
              <article
                key={principle.number}
                className="rounded-2xl border border-white/10 bg-[#111023] p-7 transition hover:-translate-y-1 hover:border-[#7C3AED]/50"
              >
                <span className="text-sm tracking-widest text-[#A78BFA]">
                  {principle.number}
                </span>

                <h3 className="mt-7 font-heading text-xl font-bold">
                  {principle.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#A1A1AA]">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-[#0D0B1D] px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="04 / SEE THE TECHNOLOGY IN ACTION"
            title="Explore the projects behind the stack."
            description="Take a closer look at selected projects to understand their product direction, implementation and documented technical foundations."
          />

          <div className="rounded-3xl border border-white/10 bg-[#17152B] p-8">
            <h3 className="font-heading text-2xl font-bold">
              Explore Our Work
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#A1A1AA]">
              Discover Smart Dukaan and KRISHI OS case studies for
              documented technology details and implementation context.
            </p>

            <Link
              to="/projects"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#A78BFA] transition hover:text-white"
            >
              View Project Case Studies →
            </Link>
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
            Have a product idea?
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#A1A1AA]">
            Tell us about your requirements. Let's explore the right
            technical direction for your next digital product.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="rounded-xl bg-[#7C3AED] px-7 py-3.5 text-sm font-semibold transition hover:bg-[#6D28D9]"
            >
              Start a Conversation →
            </Link>

            <Link
              to="/projects"
              className="rounded-xl border border-white/20 px-7 py-3.5 text-sm font-semibold transition hover:border-[#A78BFA] hover:text-[#C4B5FD]"
            >
              Explore Projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Technologies
