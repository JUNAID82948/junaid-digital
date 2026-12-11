import { Link } from 'react-router-dom'

const stages = [
  {
    number: '01',
    title: 'Discovery & Requirements',
    description:
      'Every project starts with understanding the idea, the people it serves and the problem it needs to solve.',
    activities: [
      'Understand the business idea and objectives',
      'Identify target users and their needs',
      'Discuss essential features and requirements',
      'Clarify project scope and expectations',
    ],
    outcome:
      'A clearer understanding of the project goals, requirements and priorities.',
    icon: '⌕',
  },
  {
    number: '02',
    title: 'Planning & Strategy',
    description:
      'Once the requirements are understood, we organize the work and consider an appropriate direction for the product.',
    activities: [
      'Organize features by priority',
      'Define the initial project scope',
      'Consider application architecture',
      'Identify suitable technologies and tools',
    ],
    outcome:
      'A structured project direction with defined priorities and implementation considerations.',
    icon: '◈',
  },
  {
    number: '03',
    title: 'UI/UX Design',
    description:
      'We shape the user experience and interface around usability, clarity and the intended product experience.',
    activities: [
      'Plan the interface structure',
      'Organize content and navigation',
      'Consider responsive layouts',
      'Refine visual direction and interactions',
    ],
    outcome:
      'A considered interface direction that communicates the product clearly.',
    icon: '✳',
  },
  {
    number: '04',
    title: 'Development',
    description:
      'The planned product takes shape through structured implementation of its interfaces, application logic and required integrations.',
    activities: [
      'Build frontend interfaces',
      'Implement required backend logic',
      'Connect APIs and data where needed',
      'Develop agreed application workflows',
    ],
    outcome:
      'An implemented product based on the agreed project scope.',
    icon: '⌘',
  },
  {
    number: '05',
    title: 'Testing & Quality Assurance',
    description:
      'We review the implementation and check important user journeys to identify issues and areas that need refinement.',
    activities: [
      'Review important application workflows',
      'Check responsive behavior',
      'Identify and resolve implementation issues',
      'Refine usability and interface details',
    ],
    outcome:
      'A reviewed product with identified issues addressed within the agreed scope.',
    icon: '✓',
  },
  {
    number: '06',
    title: 'Deployment & Improvement',
    description:
      'The completed work can move toward deployment, followed by opportunities for maintenance and future improvement.',
    activities: [
      'Prepare the deployment process',
      'Configure the required hosting environment',
      'Review the deployed experience',
      'Identify future improvements when needed',
    ],
    outcome:
      'A deployed product or a deployment-ready deliverable, depending on project scope.',
    icon: '↗',
  },
]

const principles = [
  {
    number: '01',
    title: 'Clarity Before Complexity',
    description:
      'Understand the requirements and keep decisions focused on what the project actually needs.',
  },
  {
    number: '02',
    title: 'Purposeful Engineering',
    description:
      'Choose suitable approaches and avoid unnecessary complexity in the product.',
  },
  {
    number: '03',
    title: 'Quality Matters',
    description:
      'Give attention to usability, responsive behavior and maintainable implementation.',
  },
  {
    number: '04',
    title: 'Continuous Improvement',
    description:
      'Treat feedback, testing and refinement as important parts of product development.',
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

function Process() {
  return (
    <div className="overflow-hidden bg-[#080817] text-white">
      {/* HERO */}
      <section className="relative border-b border-white/10 px-6 py-24 sm:py-32 lg:px-8">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#7C3AED]/20 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-sm font-semibold tracking-[0.25em] text-[#A78BFA]">
            HOW WE WORK / OUR PROCESS
          </p>

          <h1 className="max-w-4xl font-heading text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            From an idea to
            <span className="text-[#A78BFA]"> a meaningful product.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#A1A1AA] sm:text-lg">
            A thoughtful development approach built around understanding
            requirements, planning carefully, implementing with purpose
            and refining the result.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="rounded-xl bg-[#7C3AED] px-7 py-3.5 text-sm font-semibold transition hover:bg-[#6D28D9]"
            >
              Discuss Your Project →
            </Link>

            <Link
              to="/services"
              className="rounded-xl border border-white/20 px-7 py-3.5 text-sm font-semibold transition hover:border-[#A78BFA] hover:text-[#C4B5FD]"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* SIX STAGES */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="01 / THE DEVELOPMENT JOURNEY"
            title="Six stages. One thoughtful approach."
            description="Each project has its own requirements and scope. These stages provide a practical framework for organizing the journey from initial understanding to delivery."
          />

          <div className="mt-14 space-y-6">
            {stages.map((stage) => (
              <article
                key={stage.number}
                className="grid gap-8 rounded-3xl border border-white/10 bg-[#111023] p-7 transition hover:border-[#7C3AED]/50 sm:p-9 lg:grid-cols-[100px_1fr_1fr] lg:gap-10"
              >
                <div className="flex items-start justify-between lg:block">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#7C3AED]/30 bg-[#7C3AED]/10 text-3xl text-[#C4B5FD]">
                    {stage.icon}
                  </span>

                  <span className="font-heading text-2xl font-bold tracking-wider text-white/30 lg:mt-7 lg:block">
                    {stage.number}
                  </span>
                </div>

                <div>
                  <h3 className="font-heading text-2xl font-bold">
                    {stage.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-[#A1A1AA]">
                    {stage.description}
                  </p>

                  <div className="mt-7 rounded-2xl bg-[#7C3AED]/10 p-5">
                    <p className="mb-2 text-xs font-semibold tracking-widest text-[#C4B5FD]">
                      EXPECTED OUTCOME
                    </p>

                    <p className="text-sm leading-7 text-[#D4D4D8]">
                      {stage.outcome}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="mb-5 text-xs font-semibold tracking-[0.18em] text-[#A78BFA]">
                    KEY ACTIVITIES
                  </h4>

                  <ul className="space-y-4">
                    {stage.activities.map((activity) => (
                      <li
                        key={activity}
                        className="flex gap-3 text-sm leading-7 text-[#D4D4D8]"
                      >
                        <span className="text-[#A78BFA]">✦</span>
                        {activity}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPECTATIONS */}
      <section className="border-y border-white/10 bg-[#0D0B1D] px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="02 / WHAT YOU CAN EXPECT"
            title="A process built around clarity."
            description="Good collaboration starts with shared expectations. We value clear requirements, thoughtful decisions and communication throughout the development journey."
          />

          <div className="space-y-5">
            {[
              {
                title: 'Clear Requirements',
                text: 'A shared understanding of the project scope and priorities.',
              },
              {
                title: 'Thoughtful Decisions',
                text: 'Technology and implementation choices based on actual needs.',
              },
              {
                title: 'Visible Progress',
                text: 'A structured approach to reviewing work and discussing progress.',
              },
              {
                title: 'Quality Focus',
                text: 'Attention to usability, testing and refinement.',
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="flex gap-5 rounded-2xl border border-white/10 bg-[#17152B] p-5"
              >
                <span className="font-heading text-lg font-bold text-[#A78BFA]">
                  0{index + 1}
                </span>

                <div>
                  <h3 className="font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-7 text-[#A1A1AA]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="03 / OUR WORKING PRINCIPLES"
            title="The thinking behind the process."
            description="The tools and project requirements may differ, but the principles behind thoughtful software development remain important."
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

      {/* CTA */}
      <section className="bg-[#0D0B1D] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#7C3AED]/30 bg-gradient-to-br from-[#17152B] to-[#0D0B1D] px-7 py-16 text-center sm:px-12">
          <p className="text-sm font-semibold tracking-[0.2em] text-[#A78BFA]">
            HAVE AN IDEA?
          </p>

          <h2 className="mx-auto mt-6 max-w-3xl font-heading text-3xl font-bold sm:text-5xl">
            Let's make your next idea real.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#A1A1AA]">
            Tell us about your goals and requirements. Let's discuss a
            thoughtful approach to building your digital product.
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

export default Process
