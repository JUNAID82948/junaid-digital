import { Link } from 'react-router-dom'

import homeImage from '../../assets/projects/medicare/01-home-services.jpg'
import doctorsImage from '../../assets/projects/medicare/02-doctors-listing.jpg'
import signupImage from '../../assets/projects/medicare/03-patient-signup.jpg'
import loginImage from '../../assets/projects/medicare/04-patient-login.jpg'

const liveDemo =
  'https://medical-appointment-frontened-git-main-junaid82949.vercel.app/'

const features = [
  {
    number: '01',
    title: 'Healthcare Landing Page',
    description:
      'A healthcare-focused landing page presenting the platform and its medical services.',
  },
  {
    number: '02',
    title: 'Doctor Discovery',
    description:
      'Browse available doctor listings and explore the doctor discovery interface.',
  },
  {
    number: '03',
    title: 'Doctor Search & Filters',
    description:
      'Search and narrow doctor listings using the available search and filter controls.',
  },
  {
    number: '04',
    title: 'Patient Registration',
    description:
      'A dedicated patient signup interface for creating a patient account.',
  },
  {
    number: '05',
    title: 'Patient Login',
    description:
      'A separate login interface for patients accessing the application.',
  },
  {
    number: '06',
    title: 'Appointment Booking',
    description:
      'Patients can use the application to book medical appointments. This workflow has been confirmed as working.',
  },
  {
    number: '07',
    title: 'Doctor Portal',
    description:
      'A dedicated doctor login entry point for doctor-facing application access.',
  },
  {
    number: '08',
    title: 'Admin Portal',
    description:
      'A dedicated admin login entry point for administrative application access.',
  },
]

const screenshots = [
  {
    title: 'Home & Healthcare Services',
    category: 'Public Website',
    image: homeImage,
  },
  {
    title: 'Doctor Listing & Search',
    category: 'Doctor Discovery',
    image: doctorsImage,
  },
  {
    title: 'Patient Signup',
    category: 'Patient Access',
    image: signupImage,
  },
  {
    title: 'Patient Login',
    category: 'Patient Access',
    image: loginImage,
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

function MediCare() {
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
              PROJECT CASE STUDY / 03
            </p>

            <h1 className="font-heading text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              MediCare<span className="text-[#A78BFA]">.</span>
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-9 text-[#A1A1AA] sm:text-xl">
              A medical appointment platform designed to help patients discover
              doctors, explore healthcare services, create accounts and book
              medical appointments, with dedicated doctor and admin access.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {[
                'Healthcare',
                'Doctor Discovery',
                'Patient Portal',
                'Appointment Booking',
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
              <p className="text-xs tracking-widest text-[#71717A]">CATEGORY</p>
              <p className="mt-2 font-medium text-white">Healthcare Technology</p>
            </div>
            <div>
              <p className="text-xs tracking-widest text-[#71717A]">APPLICATION</p>
              <p className="mt-2 font-medium text-white">Web Application</p>
            </div>
            <div>
              <p className="text-xs tracking-widest text-[#71717A]">CORE WORKFLOW</p>
              <p className="mt-2 font-medium text-white">Medical Appointments</p>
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
              title="A digital starting point for healthcare access"
              description="MediCare brings doctor discovery, patient account access and medical appointment booking into one web application."
            />

            <p className="leading-8 text-[#A1A1AA]">
              Patients can explore the healthcare landing page, browse doctor
              listings, use the available search and filter controls, register
              or log in, and access the appointment-booking workflow.
            </p>

            <p className="mt-5 leading-8 text-[#A1A1AA]">
              The application also provides separate login entry points for
              doctors and administrators, supporting distinct user-facing
              access paths.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#17152B] p-8">
            <p className="text-sm font-semibold text-[#A78BFA]">
              PROJECT FOCUS
            </p>

            <div className="mt-7 space-y-6">
              {[
                'Healthcare services discovery',
                'Doctor listings and search',
                'Patient registration and login',
                'Medical appointment booking',
                'Doctor and admin access',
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
              Finding the right doctor should be straightforward.
            </h2>
            <p className="mt-6 leading-8 text-[#A1A1AA]">
              Patients need a clear way to explore healthcare services, discover
              doctors and access appointment booking. Separate access needs
              for patients, doctors and administrators also introduce multiple
              application entry points.
            </p>
          </div>

          <div className="rounded-2xl border border-[#7C3AED]/30 bg-gradient-to-br from-[#21183B] to-[#17152B] p-8 sm:p-10">
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#C4B5FD]">
              THE APPROACH
            </p>
            <h2 className="font-heading text-3xl font-bold">
              A connected medical appointment experience.
            </h2>
            <p className="mt-6 leading-8 text-[#D4D4D8]">
              MediCare combines healthcare information, doctor discovery,
              patient account interfaces and appointment booking, while
              providing separate login entry points for doctors and admins.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="02 / CORE CAPABILITIES"
            title="Features centered around healthcare access"
            description="The major user-facing capabilities confirmed through the supplied application screenshots and feature walkthrough."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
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

      {/* PATIENT JOURNEY */}
      <section className="border-y border-white/10 bg-[#111020] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="03 / PATIENT JOURNEY"
            title="From discovering doctors to booking appointments"
            description="A high-level view of the patient-facing journey supported by the application."
          />

          <div className="grid gap-4 md:grid-cols-5">
            {[
              ['01', 'Explore services', 'Visit the healthcare landing page and explore the available services.'],
              ['02', 'Find doctors', 'Browse doctor listings and use available search and filter controls.'],
              ['03', 'Create account', 'Register as a patient or access an existing patient account.'],
              ['04', 'Book appointment', 'Use the working appointment-booking workflow.'],
              ['05', 'Access portal', 'Use the patient login interface to access the patient-facing application.'],
            ].map(([number, title, description], index) => (
              <div
                key={number}
                className="relative rounded-xl border border-white/10 bg-[#17152B] p-6"
              >
                <p className="text-sm font-semibold text-[#A78BFA]">{number}</p>
                <h3 className="mt-5 font-heading text-lg font-semibold">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#A1A1AA]">
                  {description}
                </p>
                {index !== 4 && (
                  <span className="absolute -right-3 top-8 z-10 hidden text-[#A78BFA] lg:block">
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROLE ACCESS */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="04 / APPLICATION ACCESS"
            title="Separate entry points for different users"
            description="The application provides distinct login paths for patient, doctor and administrative users."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: 'Patient',
                description:
                  'Patient-facing registration and login interfaces, along with doctor discovery and appointment booking.',
                items: ['Patient signup', 'Patient login', 'Doctor discovery', 'Appointment booking'],
              },
              {
                title: 'Doctor',
                description:
                  'A dedicated doctor login entry point for accessing the doctor-facing side of the application.',
                items: ['Doctor login entry'],
              },
              {
                title: 'Administrator',
                description:
                  'A separate admin login entry point for administrative application access.',
                items: ['Admin login entry'],
              },
            ].map((role) => (
              <article
                key={role.title}
                className="rounded-2xl border border-white/10 bg-[#17152B] p-8"
              >
                <h3 className="font-heading text-2xl font-semibold">
                  {role.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#A1A1AA]">
                  {role.description}
                </p>
                <ul className="mt-7 space-y-3">
                  {role.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm text-[#D4D4D8]">
                      <span className="text-[#A78BFA]">✦</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SCREENSHOTS */}
      <section className="border-y border-white/10 bg-[#111020] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="05 / PRODUCT SCREENSHOTS"
            title="Inside MediCare"
            description="A look at the supplied application screens for healthcare services, doctor discovery and patient account access."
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
                    alt={`MediCare ${item.title} screenshot`}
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

      {/* PROJECT REVIEW */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="06 / PROJECT WORKFLOWS"
              title="A connected healthcare experience"
              description="The application brings together the main patient-facing discovery and appointment journey with separate role-based login entry points."
            />

            <div className="rounded-2xl border border-white/10 bg-[#17152B] p-8">
              <div className="space-y-5">
                {[
                  'Explore the healthcare landing page and services.',
                  'Browse doctors and use the visible search and filter interface.',
                  'Register or log in through the patient access screens.',
                  'Complete the appointment-booking workflow.',
                  'Access the dedicated doctor and admin login entry points.',
                ].map((item, index) => (
                  <div key={item} className="flex gap-4">
                    <span className="font-semibold text-[#A78BFA]">
                      0{index + 1}
                    </span>
                    <p className="text-sm leading-7 text-[#A1A1AA]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow="07 / TECHNICAL TRANSPARENCY"
              title="What is verified and what remains unverified"
              description="This portfolio page distinguishes confirmed application behavior from implementation details that have not been inspected."
            />

            <div className="rounded-2xl border border-white/10 bg-[#17152B] p-8">
              <h3 className="font-heading text-lg font-semibold text-[#C4B5FD]">
                Confirmed
              </h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#D4D4D8]">
                <li>✓ Healthcare landing page and services interface</li>
                <li>✓ Doctor listings and visible search/filter controls</li>
                <li>✓ Patient signup and login interfaces</li>
                <li>✓ Appointment booking confirmed working</li>
                <li>✓ Doctor and admin login confirmed working</li>
              </ul>

              <div className="my-7 border-t border-white/10" />

              <h3 className="font-heading text-lg font-semibold text-[#C4B5FD]">
                Not independently inspected
              </h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#A1A1AA]">
                <li>• Frontend and backend technology stack</li>
                <li>• Database design and data models</li>
                <li>• Authentication and authorization implementation</li>
                <li>• Payment integrations and transaction handling</li>
                <li>• Automated test coverage and security review</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-28 pt-8 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#7C3AED]/30 bg-gradient-to-br from-[#241743] to-[#111020] px-7 py-16 text-center sm:px-12">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#C4B5FD]">
            EXPLORE MEDICARE
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl font-heading text-3xl font-bold sm:text-5xl">
            Discover a more connected healthcare experience.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#A1A1AA]">
            Explore the deployed MediCare application and its doctor discovery
            and appointment-booking experience.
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
              More Projects
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default MediCare
