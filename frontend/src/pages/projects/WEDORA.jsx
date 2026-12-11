import { Link } from 'react-router-dom'

import loginImage from '../../assets/projects/wedora/01-wedora-login.jpg'
import dashboardImage from '../../assets/projects/wedora/02-wedora-dashboard.jpg'
import weddingsImage from '../../assets/projects/wedora/03-wedora-weddings.jpg'
import usersImage from '../../assets/projects/wedora/04-wedora-users.jpg'
import rolesImage from '../../assets/projects/wedora/05-wedora-roles.jpg'

const liveDemo = 'https://wedora-wedding-os.vercel.app'

const capabilities = [
  {
    number: '01',
    title: 'Admin Login Interface',
    description:
      'A dedicated administrator sign-in interface for accessing the Wedding OS administration area.',
  },
  {
    number: '02',
    title: 'Super Admin Dashboard',
    description:
      'A centralized dashboard displaying platform-level wedding, user, vendor and system overview information.',
  },
  {
    number: '03',
    title: 'Wedding Management',
    description:
      'A dedicated administration screen for viewing wedding records and accessing wedding-related management actions.',
  },
  {
    number: '04',
    title: 'User Management',
    description:
      'An administrative interface for viewing platform users and their associated account information.',
  },
  {
    number: '05',
    title: 'Role Management',
    description:
      'A dedicated interface for managing platform roles and viewing role-related administration controls.',
  },
  {
    number: '06',
    title: 'Platform Administration',
    description:
      'A broad administration interface with navigation covering multiple wedding operations and platform domains.',
  },
]

const modules = [
  'Couples',
  'Events',
  'Guests',
  'Guest Groups',
  'Guest Check-In',
  'Families',
  'Seating Management',
  'Hotels & Rooms',
  'Room Allocation',
  'Vendors',
  'Vendor Contracts',
  'Permissions',
  'Analytics',
  'Wedding Brain',
  'AI Planner',
  'AI Timeline',
  'Notifications',
  'Audit Logs',
  'System Settings',
]

const screenshots = [
  {
    title: 'Admin Login',
    category: 'Administrator Access',
    image: loginImage,
  },
  {
    title: 'Super Admin Dashboard',
    category: 'Platform Overview',
    image: dashboardImage,
  },
  {
    title: 'Wedding Management',
    category: 'Wedding Administration',
    image: weddingsImage,
  },
  {
    title: 'User Management',
    category: 'User Administration',
    image: usersImage,
  },
  {
    title: 'Role Management',
    category: 'Access Administration',
    image: rolesImage,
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

function WEDORA() {
  return (
    <div className="min-h-screen bg-[#080817] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 pb-20 pt-24 lg:px-8 lg:pb-28 lg:pt-32">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#7C3AED]/15 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <Link
            to="/projects"
            className="mb-12 inline-flex items-center gap-2 text-sm text-[#A1A1AA] transition hover:text-white"
          >
            <span>←</span> Back to Projects
          </Link>

          <div className="max-w-4xl">
            <p className="mb-6 text-sm font-semibold tracking-[0.25em] text-[#A78BFA]">
              PROJECT CASE STUDY / 04
            </p>

            <h1 className="font-heading text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              WEDORA<span className="text-[#A78BFA]">.</span>
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-9 text-[#A1A1AA] sm:text-xl">
              A Wedding Operating System with a centralized administration
              interface for wedding records, platform users, roles and a broad
              collection of wedding-related management areas.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {[
                'Wedding Technology',
                'Wedding Management',
                'Admin Dashboard',
                'User Management',
                'Role Management',
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-4 py-2 text-sm text-[#C4B5FD]"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href={liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-[#7C3AED] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#6D28D9]"
              >
                Explore Live Demo ↗
              </a>

              <a
                href="#overview"
                className="rounded-xl border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-[#A78BFA] hover:text-[#A78BFA]"
              >
                Explore Case Study ↓
              </a>
            </div>
          </div>

          <div className="mt-20 grid gap-5 border-t border-white/10 pt-8 sm:grid-cols-3">
            <div>
              <p className="text-xs tracking-widest text-[#71717A]">
                CATEGORY
              </p>
              <p className="mt-2 font-medium text-white">
                Wedding Management Technology
              </p>
            </div>

            <div>
              <p className="text-xs tracking-widest text-[#71717A]">
                APPLICATION
              </p>
              <p className="mt-2 font-medium text-white">Web Application</p>
            </div>

            <div>
              <p className="text-xs tracking-widest text-[#71717A]">
                VISIBLE ADMIN AREAS
              </p>
              <p className="mt-2 font-medium text-white">
                Weddings, Users & Roles
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section id="overview" className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              eyebrow="01 / PROJECT OVERVIEW"
              title="A centralized administration experience for weddings"
              description="WEDORA presents a Wedding OS administration interface designed around wedding records, users, roles and multiple wedding-related management areas."
            />

            <p className="leading-8 text-[#A1A1AA]">
              The supplied application screens show an administrator login,
              a Super Admin dashboard, a wedding management interface, a user
              management screen and a role management screen.
            </p>

            <p className="mt-5 leading-8 text-[#A1A1AA]">
              The visible navigation also presents a wider collection of
              wedding operations, including guests, events, seating, hotels,
              vendors, analytics and AI-related areas.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#17152B] p-8">
            <p className="text-sm font-semibold text-[#A78BFA]">
              PROJECT FOCUS
            </p>

            <div className="mt-7 space-y-6">
              {[
                'Centralized administration dashboard',
                'Wedding records management interface',
                'Platform user management',
                'Role management interface',
                'Multiple wedding operations in navigation',
              ].map((item, index) => (
                <div key={item} className="flex gap-4">
                  <span className="text-sm font-semibold text-[#A78BFA]">
                    0{index + 1}
                  </span>
                  <p className="text-sm leading-6 text-[#E4E4E7]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CHALLENGE & APPROACH */}
      <section className="border-y border-white/10 bg-[#111020] px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#17152B] p-8 sm:p-10">
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#A78BFA]">
              THE CHALLENGE
            </p>

            <h2 className="font-heading text-3xl font-bold">
              Wedding operations involve multiple connected areas.
            </h2>

            <p className="mt-6 leading-8 text-[#A1A1AA]">
              Wedding-related administration can involve wedding records,
              people, guests, events, vendors, accommodation and other
              operational areas. Managing these domains introduces a need
              for clear administrative organization.
            </p>
          </div>

          <div className="rounded-2xl border border-[#7C3AED]/30 bg-gradient-to-br from-[#21183B] to-[#17152B] p-8 sm:p-10">
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#C4B5FD]">
              THE APPROACH
            </p>

            <h2 className="font-heading text-3xl font-bold">
              Bring administration into one organized interface.
            </h2>

            <p className="mt-6 leading-8 text-[#D4D4D8]">
              WEDORA presents a central administration experience with
              dedicated screens for platform overview, wedding records,
              users and roles, alongside navigation for additional
              wedding-related domains.
            </p>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="02 / VISIBLE CAPABILITIES"
            title="The administration experience"
            description="These capabilities are based on the supplied application screenshots. Their presence in the interface does not independently verify every underlying workflow."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((feature) => (
              <article
                key={feature.number}
                className="rounded-2xl border border-white/10 bg-[#17152B] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/50"
              >
                <p className="text-sm font-semibold text-[#A78BFA]">
                  {feature.number}
                </p>

                <h3 className="mt-6 font-heading text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#A1A1AA]">
                  {feature.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM MODULES */}
      <section className="border-y border-white/10 bg-[#111020] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="03 / PLATFORM NAVIGATION"
            title="A wider wedding operations workspace"
            description="The following module names are visible in the supplied application navigation. They are presented as visible product areas, not as independently tested working features."
          />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((module, index) => (
              <div
                key={module}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#17152B] px-5 py-4"
              >
                <span className="text-xs font-semibold text-[#A78BFA]">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span className="text-sm font-medium text-[#E4E4E7]">
                  {module}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs leading-6 text-[#71717A]">
            Navigation visibility does not confirm implementation completeness,
            backend behavior or successful end-to-end workflows.
          </p>
        </div>
      </section>

      {/* SCREENSHOTS */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="04 / PRODUCT SCREENSHOTS"
            title="Inside WEDORA"
            description="Five supplied screens showing the administrator entry point and key administration interfaces."
          />

          <div className="grid gap-6 sm:grid-cols-2">
            {screenshots.map((item) => (
              <article
                key={item.title}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#17152B] transition hover:border-[#7C3AED]/50"
              >
                <div className="overflow-hidden bg-[#080817]">
                  <img
                    src={item.image}
                    alt={`WEDORA ${item.title} screenshot`}
                    loading="lazy"
                    className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <h3 className="text-base font-semibold text-white">
                    {item.title}
                  </h3>

                  <span className="rounded-full border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-3 py-1 text-xs text-[#C4B5FD]">
                    {item.category}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs leading-6 text-[#71717A]">
            Screenshots were supplied for portfolio presentation. Review them
            for private or personal information before public release.
          </p>
        </div>
      </section>

      {/* TECHNICAL TRANSPARENCY */}
      <section className="border-y border-white/10 bg-[#111020] px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="05 / PRODUCT REVIEW"
              title="What the available evidence establishes"
              description="The case study separates what can be seen in the supplied screens from implementation details that have not been inspected."
            />

            <div className="rounded-2xl border border-white/10 bg-[#17152B] p-8">
              <h3 className="font-heading text-lg font-semibold text-[#C4B5FD]">
                Visible in supplied screenshots
              </h3>

              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#D4D4D8]">
                <li>✓ Administrator login interface</li>
                <li>✓ Super Admin dashboard</li>
                <li>✓ Wedding management screen</li>
                <li>✓ User management screen</li>
                <li>✓ Role management screen</li>
                <li>✓ Navigation labels for additional platform areas</li>
              </ul>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="06 / TECHNICAL TRANSPARENCY"
              title="Implementation details not yet verified"
              description="The source repository was not available for code-level inspection."
            />

            <div className="rounded-2xl border border-white/10 bg-[#17152B] p-8">
              <h3 className="font-heading text-lg font-semibold text-[#C4B5FD]">
                Not independently inspected
              </h3>

              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#A1A1AA]">
                <li>• Frontend and backend technology stack</li>
                <li>• Database architecture and data models</li>
                <li>• Authentication and authorization implementation</li>
                <li>• Role and permission enforcement</li>
                <li>• Wedding and guest workflow completion</li>
                <li>• AI module implementation and integrations</li>
                <li>• Automated tests and security review</li>
                <li>• Deployment and infrastructure configuration</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-28 pt-24 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#7C3AED]/30 bg-gradient-to-br from-[#241743] to-[#111020] px-7 py-16 text-center sm:px-12">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#C4B5FD]">
            EXPLORE WEDORA
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl font-heading text-3xl font-bold sm:text-5xl">
            A centralized workspace for wedding administration.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#A1A1AA]">
            Explore the deployed WEDORA application and its visible
            wedding administration experience.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href={liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#7C3AED] px-7 py-3.5 text-sm font-semibold transition hover:bg-[#6D28D9]"
            >
              Visit Live Demo ↗
            </a>

            <Link
              to="/projects"
              className="rounded-xl border border-white/20 px-7 py-3.5 text-sm font-semibold transition hover:border-[#A78BFA] hover:text-[#C4B5FD]"
            >
              More Projects →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default WEDORA
