import { Link } from "react-router-dom"

const projects = [
  {
    number: '01',
    name: 'Smart Dukaan',
    category: 'Business Management',
    description:
      'A hardware shop management system designed to simplify billing, product management and business operations.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    demo: 'https://smart-dukaan-frontend.vercel.app',
  },
  {
    number: '02',
    name: 'KRISHI OS',
    category: 'Agriculture Technology',
    description:
      'An agriculture intelligence platform bringing farm management and intelligent agricultural insights together.',
    technologies: [],
    demo: 'https://krishi-os-alpha.vercel.app/',
  },
  {
    number: '03',
    name: 'WEDORA',
    category: 'Wedding Management',
    description:
      'A digital wedding management platform designed to organize wedding-related planning and activities.',
    technologies: [],
    demo: 'https://wedora-wedding-os.vercel.app',
  },
  {
    number: '04',
    name: 'Medical Appointment System',
    category: 'Healthcare Technology',
    description:
      'A digital platform focused on organizing medical appointment-related workflows.',
    technologies: [],
    demo: 'https://medical-appointment-frontened-git-main-junaid82949.vercel.app/',
  },
]

function FeaturedProjects() {
  return (
    <section className="bg-[#080817] px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-[#A78BFA]">
              OUR WORK
            </p>

            <h2 className="max-w-2xl font-heading text-4xl font-bold leading-tight text-white sm:text-5xl">
              Projects built to solve
              <span className="text-[#A78BFA]"> real problems.</span>
            </h2>

            <p className="mt-5 max-w-xl leading-8 text-[#A1A1AA]">
              Explore selected digital products and software projects
              developed by JUNAID DIGITAL.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#A78BFA] transition-colors hover:text-white"
          >
            View All Projects <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#17152B] transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/60"
            >
              <div className="flex min-h-56 items-center justify-center bg-gradient-to-br from-[#17152B] via-[#21183B] to-[#080817] p-8">
                <div className="text-center">
                  <span className="mb-4 block text-sm tracking-[0.3em] text-[#A78BFA]">
                    PROJECT {project.number}
                  </span>

                  <h3 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                    {project.name}
                  </h3>

                  <p className="mt-3 text-sm text-[#A1A1AA]">
                    {project.category}
                  </p>
                </div>
              </div>

              <div className="p-7">
                <p className="leading-7 text-[#A1A1AA]">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-[#A78BFA]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#A78BFA] transition-all group-hover:gap-3"
                >
                  View Live Project <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProjects
