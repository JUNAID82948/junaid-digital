import { Link } from 'react-router-dom'

const projects = [
  {
    slug: 'smart-dukaan',
    number: '01',
    name: 'Smart Dukaan',
    category: 'Business Management',
    description:
      'A hardware shop management system designed to simplify billing, product management and business operations.',
    technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
    demo: 'https://smart-dukaan-frontend.vercel.app',
  },
  {
    slug: 'krishi-os',
    number: '02',
    name: 'KRISHI OS',
    category: 'Agriculture Technology',
    description:
      'An agriculture intelligence platform bringing farm management and intelligent agricultural insights together.',
    technologies: [],
    demo: 'https://krishi-os-alpha.vercel.app/',
  },
  {
    slug: 'wedora',
    number: '03',
    name: 'WEDORA',
    category: 'Wedding Management',
    description:
      'A digital wedding management platform designed to organize wedding-related planning and activities.',
    technologies: [],
    demo: 'https://wedora-wedding-os.vercel.app',
  },
  {
    slug: 'medicare',
    number: '04',
    name: 'MediCare',
    category: 'Healthcare Technology',
    description:
      'A digital platform focused on organizing medical appointment-related workflows.',
    technologies: [],
    demo: 'https://medical-appointment-frontened-git-main-junaid82949.vercel.app/',
  },
]

function Projects() {
  return (
    <section className="min-h-screen bg-[#080817] px-6 py-24 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 text-center">
          <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-[#A78BFA]">
            OUR PORTFOLIO
          </p>

          <h1 className="font-heading text-4xl font-bold sm:text-5xl lg:text-6xl">
            Selected Projects<span className="text-[#A78BFA]">.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-[#A1A1AA]">
            Explore software projects and digital products built to address
            practical needs across different domains.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#17152B] transition-all duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/60"
            >
              <div className="flex min-h-64 items-center justify-center bg-gradient-to-br from-[#21183B] to-[#080817] p-8">
                <div className="text-center">
                  <p className="mb-4 text-sm tracking-[0.3em] text-[#A78BFA]">
                    PROJECT {project.number}
                  </p>

                  <h2 className="font-heading text-3xl font-bold sm:text-4xl">
                    {project.name}
                  </h2>

                  <p className="mt-3 text-sm text-[#A1A1AA]">
                    {project.category}
                  </p>
                </div>
              </div>

              <div className="p-7">
                <p className="leading-7 text-[#A1A1AA]">
                  {project.description}
                </p>

                {project.technologies.length > 0 && (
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
                )}

                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="text-sm font-semibold text-[#A78BFA] hover:text-white"
                  >
                    View Case Study →
                  </Link>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-white hover:text-[#A78BFA]"
                  >
                    Live Demo ↗
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
