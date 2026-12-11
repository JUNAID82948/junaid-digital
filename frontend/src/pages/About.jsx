import { Link } from 'react-router-dom'

const focusAreas = [
  {
    number: '01',
    title: 'Full-Stack Development',
    description:
      'Modern web applications that bring together thoughtful interfaces, application logic and reliable integrations.',
  },
  {
    number: '02',
    title: 'Custom Software',
    description:
      'Purpose-built digital products designed around practical business requirements and workflows.',
  },
  {
    number: '03',
    title: 'AI & Machine Learning',
    description:
      'Intelligent application experiences that apply AI and machine learning to relevant real-world problems.',
  },
  {
    number: '04',
    title: 'Digital Product Engineering',
    description:
      'Structured product development focused on usability, maintainability and continuous improvement.',
  },
]

const principles = [
  {
    number: '01',
    title: 'Understand Before Building',
    description:
      'Start with the problem, understand the requirements and identify what the product actually needs to achieve.',
  },
  {
    number: '02',
    title: 'Build With Purpose',
    description:
      'Choose suitable technologies and create practical solutions instead of adding complexity without a reason.',
  },
  {
    number: '03',
    title: 'Focus on Quality',
    description:
      'Give attention to usability, maintainable code, responsive interfaces and dependable application behavior.',
  },
  {
    number: '04',
    title: 'Improve Continuously',
    description:
      'Review, test and refine digital products as requirements and user needs evolve.',
  },
]

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="mb-4 text-xs font-semibold tracking-[0.25em] text-[#A78BFA]">
        {eyebrow}
      </p>

      <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
        {title}
        <span className="text-[#A78BFA]">.</span>
      </h2>

      {description && (
        <p className="mt-5 leading-8 text-[#A1A1AA]">{description}</p>
      )}
    </div>
  )
}

function About() {
  return (
    <div className="min-h-screen bg-[#080817] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 py-28 lg:px-8 lg:py-36">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#7C3AED]/15 blur-[120px]"
        />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-sm font-semibold tracking-[0.25em] text-[#A78BFA]">
            ABOUT JUNAID DIGITAL
          </p>

          <h1 className="max-w-5xl font-heading text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            We turn ideas into
            <span className="block text-[#A78BFA]">
              meaningful digital products.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-9 text-[#A1A1AA]">
            JUNAID DIGITAL is an emerging software development studio focused
            on modern web applications, custom software and AI-powered
            digital solutions.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="rounded-xl bg-[#7C3AED] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#6D28D9]"
            >
              Explore Our Work →
            </Link>

            <Link
              to="/contact"
              className="rounded-xl border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#A78BFA] hover:text-[#A78BFA]"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="01 / WHO WE ARE"
              title="Technology should solve meaningful problems."
              description="Our focus is on creating useful digital experiences through thoughtful software development and practical technology."
            />
          </div>

          <div className="space-y-6 text-base leading-8 text-[#A1A1AA]">
            <p>
              JUNAID DIGITAL is an independently operated, emerging software
              development studio with a focus on building modern digital
              products for businesses and evolving ideas.
            </p>

            <p>
              Our work spans full-stack web development, custom software,
              AI and machine learning concepts, and business-focused
              application experiences.
            </p>

            <p>
              We approach development by understanding the problem first,
              selecting an appropriate solution and paying attention to
              the details that make software useful and maintainable.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="border-y border-white/10 bg-[#111020] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="02 / OUR DIRECTION"
            title="Purpose behind the work."
            description="The principles that guide the products we aim to build and the way we approach software development."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-[#17152B] p-8 sm:p-10">
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#7C3AED]/20 text-2xl text-[#A78BFA]">
                ◈
              </div>

              <p className="text-xs font-semibold tracking-[0.2em] text-[#A78BFA]">
                OUR MISSION
              </p>

              <h3 className="mt-5 font-heading text-2xl font-bold">
                Build technology with practical value.
              </h3>

              <p className="mt-5 leading-8 text-[#A1A1AA]">
                Create useful software and digital products that help address
                real problems, simplify workflows and improve how people
                interact with technology.
              </p>
            </article>

            <article className="rounded-2xl border border-[#7C3AED]/30 bg-gradient-to-br from-[#21183B] to-[#17152B] p-8 sm:p-10">
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-[#A78BFA]/15 text-2xl text-[#C4B5FD]">
                ✦
              </div>

              <p className="text-xs font-semibold tracking-[0.2em] text-[#C4B5FD]">
                OUR VISION
              </p>

              <h3 className="mt-5 font-heading text-2xl font-bold">
                Grow through meaningful digital innovation.
              </h3>

              <p className="mt-5 leading-8 text-[#D4D4D8]">
                Build a trusted software development studio that creates
                thoughtful digital solutions and serves businesses across
                different markets.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* WHAT WE BUILD */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="03 / WHAT WE BUILD"
            title="Technology focused on real-world needs."
            description="Our areas of focus cover the foundations of modern software and digital product development."
          />

          <div className="grid gap-5 sm:grid-cols-2">
            {focusAreas.map((item) => (
              <article
                key={item.number}
                className="rounded-2xl border border-white/10 bg-[#17152B] p-8 transition duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/50"
              >
                <p className="text-sm font-semibold text-[#A78BFA]">
                  {item.number}
                </p>

                <h3 className="mt-6 font-heading text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#A1A1AA]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DEVELOPMENT PRINCIPLES */}
      <section className="border-y border-white/10 bg-[#111020] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="04 / OUR DEVELOPMENT PHILOSOPHY"
            title="A thoughtful approach to building software."
            description="A practical development philosophy that keeps the problem, product quality and user experience at the center."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((item) => (
              <article
                key={item.number}
                className="rounded-2xl border border-white/10 bg-[#17152B] p-7"
              >
                <p className="text-sm font-semibold text-[#A78BFA]">
                  {item.number}
                </p>

                <h3 className="mt-6 font-heading text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#A1A1AA]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY JUNAID DIGITAL */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="05 / WHY JUNAID DIGITAL"
              title="Focused on the details that matter."
              description="We value clarity, practical engineering decisions and digital experiences built around actual requirements."
            />
          </div>

          <div className="space-y-5">
            {[
              'Problem-first thinking and requirement understanding.',
              'Solutions shaped around specific business needs.',
              'Attention to responsive design and usability.',
              'Thoughtful technology choices and maintainable development.',
              'A focus on testing, refinement and continuous improvement.',
            ].map((item, index) => (
              <div
                key={item}
                className="flex gap-4 rounded-xl border border-white/10 bg-[#17152B] p-5"
              >
                <span className="font-semibold text-[#A78BFA]">
                  0{index + 1}
                </span>

                <p className="text-sm leading-7 text-[#D4D4D8]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-28 pt-8 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl border border-[#7C3AED]/30 bg-gradient-to-br from-[#241743] to-[#111020] px-7 py-16 text-center sm:px-12">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#C4B5FD]">
            LET&apos;S WORK TOGETHER
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl font-heading text-3xl font-bold sm:text-5xl">
            Have an idea worth building?
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#A1A1AA]">
            Tell us what you are planning. Let&apos;s explore how thoughtful
            software and technology can help bring your idea to life.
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

export default About
