import { Link } from 'react-router-dom'

import adminDashboard from '../../assets/projects/krishi-os/01-admin-dashboard.jpg'
import farmerManagement from '../../assets/projects/krishi-os/02-farmer-management.jpg'
import farmManagement from '../../assets/projects/krishi-os/03-farm-management.jpg'
import cropIntelligence from '../../assets/projects/krishi-os/04-crop-intelligence.jpg'
import loginImage from '../../assets/projects/krishi-os/05-login.jpg'
import farmerDashboard from '../../assets/projects/krishi-os/06-farmer-dashboard.jpg'
import myFarms from '../../assets/projects/krishi-os/07-my-farms.jpg'
import cropPlanning from '../../assets/projects/krishi-os/08-crop-planning.jpg'
import farmerOffers from '../../assets/projects/krishi-os/09-farmer-crop-offers.jpg'
import cropContracts from '../../assets/projects/krishi-os/10-crop-contracts.jpg'
import buyerDashboard from '../../assets/projects/krishi-os/11-buyer-dashboard.jpg'
import cropDemands from '../../assets/projects/krishi-os/12-crop-demands.jpg'
import marketListings from '../../assets/projects/krishi-os/13-crop-market-listings.jpg'
import buyerOffers from '../../assets/projects/krishi-os/14-buyer-offers.jpg'
import buyerContracts from '../../assets/projects/krishi-os/15-buyer-contracts.jpg'
import createDemand from '../../assets/projects/krishi-os/16-create-crop-demand.jpg'

const capabilities = [
  {
    number: '01',
    title: 'Farmer & User Management',
    description:
      'Farmer records, user accounts and role-aware access workflows connect platform users with their agriculture operations.',
  },
  {
    number: '02',
    title: 'Farm Management',
    description:
      'Organize farm information and related agricultural records through dedicated farm-management workflows.',
  },
  {
    number: '03',
    title: 'Crop Intelligence & Planning',
    description:
      'Crop-related workflows bring crop information, crop planning and agricultural decision-support capabilities together.',
  },
  {
    number: '04',
    title: 'Soil & Irrigation Advisory',
    description:
      'Dedicated intelligence modules support soil-related guidance and irrigation decision workflows.',
  },
  {
    number: '05',
    title: 'Weather & Remote Monitoring',
    description:
      'Weather information, forecasts, alerts and remote-monitoring modules contribute to farm-context awareness.',
  },
  {
    number: '06',
    title: 'AI Agriculture Intelligence',
    description:
      'Agriculture Brain, Farmer Copilot, Crop Doctor, Farm Health and other intelligence modules organize contextual agricultural insights.',
  },
  {
    number: '07',
    title: 'Mandi & Market Intelligence',
    description:
      'Market and mandi workflows support price information, market intelligence and price-prediction capabilities.',
  },
  {
    number: '08',
    title: 'Crop Marketplace & Contracts',
    description:
      'Farmer listings, buyer demands, offers and crop contracts connect agricultural supply and buyer requirements.',
  },
]

const intelligenceModules = [
  'Agriculture Brain',
  'Farmer Copilot',
  'Crop Doctor',
  'Soil Advisor',
  'Irrigation Advisor',
  'Crop Planner',
  'Yield Prediction',
  'Farm Health',
  'Satellite Intelligence',
  'Remote Monitoring',
  'AI Recommendations',
  'AI Price Prediction',
]

const architecture = [
  {
    title: 'Frontend',
    description:
      'React application built with Vite. React Router manages application navigation, while Axios is used for communication with backend APIs.',
  },
  {
    title: 'Backend & API',
    description:
      'Node.js and Express provide API endpoints, request handling, authentication, authorization and application business logic.',
  },
  {
    title: 'Database',
    description:
      'MongoDB with Mongoose models supports connected agriculture, user, farm, crop, market and platform records.',
  },
  {
    title: 'Security & Testing',
    description:
      'The backend uses JWT-based authentication and supporting security middleware. Jest and Supertest are used for automated testing.',
  },
]

const engineeringDecisions = [
  {
    title: 'Canonical farm ownership',
    description:
      'The agriculture data model follows the User → Farmer → Farm relationship. Farm ownership is resolved through the Farmer record rather than directly treating a User as the farm owner.',
  },
  {
    title: 'Role-aware farm access',
    description:
      'The Agriculture Brain includes a farm-access helper that resolves the requested farm against the authenticated user and role, with an administrative access path.',
  },
  {
    title: 'Context-driven intelligence',
    description:
      'The Agriculture Brain gathers available farmer, farm, crop, soil, irrigation, weather, satellite and other agriculture records to build a structured context.',
  },
  {
    title: 'Explainable intelligence modules',
    description:
      'Modules such as Farm Health and Satellite Intelligence provide structured analysis and risk/context signals instead of presenting every output as an unexplained prediction.',
  },
]

const screenshots = [
  { title: 'Admin Dashboard', image: adminDashboard, group: 'Administration' },
  { title: 'Farmer Management', image: farmerManagement, group: 'Administration' },
  { title: 'Farm Management', image: farmManagement, group: 'Farm Operations' },
  { title: 'Crop Intelligence', image: cropIntelligence, group: 'Crop Intelligence' },
  { title: 'Login Interface', image: loginImage, group: 'Access' },
  { title: 'Farmer Dashboard', image: farmerDashboard, group: 'Farmer Portal' },
  { title: 'My Farms', image: myFarms, group: 'Farmer Portal' },
  { title: 'Crop Planning', image: cropPlanning, group: 'Farmer Portal' },
  { title: 'Farmer Crop Offers', image: farmerOffers, group: 'Marketplace' },
  { title: 'Crop Contracts', image: cropContracts, group: 'Marketplace' },
  { title: 'Buyer Dashboard', image: buyerDashboard, group: 'Buyer Portal' },
  { title: 'Crop Demands', image: cropDemands, group: 'Buyer Portal' },
  { title: 'Crop Market Listings', image: marketListings, group: 'Marketplace' },
  { title: 'Buyer Offers', image: buyerOffers, group: 'Buyer Portal' },
  { title: 'Buyer Contracts', image: buyerContracts, group: 'Buyer Portal' },
  { title: 'Create Crop Demand', image: createDemand, group: 'Buyer Portal' },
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

function KrishiOS() {
  return (
    <div className="min-h-screen bg-[#080817] text-white">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 pb-20 pt-24 lg:px-8 lg:pb-28 lg:pt-32">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#7C3AED]/15 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-emerald-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <Link
            to="/projects"
            className="mb-12 inline-flex items-center gap-2 text-sm text-[#A1A1AA] transition hover:text-white"
          >
            <span>←</span> Back to Projects
          </Link>

          <div className="max-w-4xl">
            <p className="mb-6 text-sm font-semibold tracking-[0.25em] text-[#A78BFA]">
              PROJECT CASE STUDY / 02
            </p>

            <h1 className="font-heading text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              KRISHI OS<span className="text-[#A78BFA]">.</span>
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-9 text-[#A1A1AA] sm:text-xl">
              An AI-enabled agriculture operating system bringing farmer
              management, farm operations, crop intelligence, agricultural
              insights and crop marketplace workflows into one connected
              platform.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {[
                'Agriculture Technology',
                'AI Agriculture',
                'Farm Management',
                'Crop Marketplace',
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
                href="https://krishi-os-alpha.vercel.app/"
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
              <p className="mt-2 font-medium text-white">
                Agriculture Technology
              </p>
            </div>
            <div>
              <p className="text-xs tracking-widest text-[#71717A]">APPLICATION</p>
              <p className="mt-2 font-medium text-white">Web Application</p>
            </div>
            <div>
              <p className="text-xs tracking-widest text-[#71717A]">ARCHITECTURE</p>
              <p className="mt-2 font-medium text-white">
                Separate Frontend & Backend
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
              title="A connected digital platform for agriculture"
              description="KRISHI OS is designed to bring multiple agriculture workflows together through a unified web application."
            />

            <p className="leading-8 text-[#A1A1AA]">
              The platform connects farmer and farm management with crop
              planning, soil and irrigation advisory, weather context,
              agriculture intelligence, market information and crop
              marketplace workflows.
            </p>

            <p className="mt-5 leading-8 text-[#A1A1AA]">
              Its architecture includes dedicated backend modules for
              agriculture data, user access, intelligence services and
              marketplace operations, supported by a separate React frontend.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#17152B] p-8">
            <p className="text-sm font-semibold text-[#A78BFA]">
              PLATFORM SCOPE
            </p>

            <div className="mt-7 space-y-6">
              {[
                'Farmer, user and farm management',
                'Crop, soil and irrigation workflows',
                'Weather and satellite intelligence',
                'AI-supported agriculture modules',
                'Mandi, buyers, offers and crop contracts',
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
              Agriculture workflows span multiple domains.
            </h2>
            <p className="mt-6 leading-8 text-[#A1A1AA]">
              Agriculture operations involve connected information about
              farmers, farms, crops, soil, irrigation, weather and markets.
              Managing these domains without a shared digital context can make
              information and decision workflows difficult to coordinate.
            </p>
          </div>

          <div className="rounded-2xl border border-[#7C3AED]/30 bg-gradient-to-br from-[#21183B] to-[#17152B] p-8 sm:p-10">
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#C4B5FD]">
              THE APPROACH
            </p>
            <h2 className="font-heading text-3xl font-bold">
              One platform connecting agriculture domains.
            </h2>
            <p className="mt-6 leading-8 text-[#D4D4D8]">
              KRISHI OS organizes these domains through connected application
              modules, shared agriculture context, intelligence services and
              marketplace workflows for farmers and buyers.
            </p>
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="02 / CORE CAPABILITIES"
            title="A broad set of connected agriculture workflows"
            description="Major capability areas represented by the implemented application modules."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item) => (
              <article
                key={item.number}
                className="rounded-2xl border border-white/10 bg-[#17152B] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#7C3AED]/50"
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

      {/* AGRICULTURE INTELLIGENCE */}
      <section className="border-y border-white/10 bg-[#111020] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="03 / AGRICULTURE INTELLIGENCE"
            title="Intelligence modules built around farm context"
            description="KRISHI OS includes dedicated agriculture intelligence modules covering advisory, crop insights, farm health, satellite analysis and market-related predictions."
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {intelligenceModules.map((module, index) => (
              <div
                key={module}
                className="flex items-center gap-4 rounded-xl border border-white/10 bg-[#17152B] p-5"
              >
                <span className="font-heading text-lg font-bold text-[#A78BFA]">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium text-[#E4E4E7]">
                  {module}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#7C3AED]/30 bg-[#17152B] p-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A78BFA]">
              AGRICULTURE BRAIN
            </p>
            <h3 className="mt-4 font-heading text-2xl font-semibold">
              Building a structured context around each farm
            </h3>
            <p className="mt-4 max-w-4xl leading-8 text-[#A1A1AA]">
              The Agriculture Brain gathers relevant farmer, user, farm, plot,
              crop, soil, irrigation, weather, satellite and alert information.
              It also builds data-availability information and risk signals
              that can support contextual agriculture intelligence workflows.
            </p>
          </div>

          <p className="mt-5 text-xs leading-6 text-[#71717A]">
            These are application intelligence modules. Their presence does
            not imply that every module uses a separately trained machine
            learning model or an external AI provider.
          </p>
        </div>
      </section>

      {/* FARMER & BUYER WORKFLOWS */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="04 / CONNECTED WORKFLOWS"
            title="Connecting farmers, farms and crop buyers"
            description="The application includes separate farmer and buyer-facing workflows alongside administrative management."
          />

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: 'Administration',
                description:
                  'Administrative screens support platform-level visibility and management of farmer, farm and crop-related records.',
                items: ['Admin dashboard', 'Farmer management', 'Farm management'],
              },
              {
                title: 'Farmer Portal',
                description:
                  'Farmer-facing screens organize farm information, crop planning and participation in crop marketplace workflows.',
                items: ['Farmer dashboard', 'My farms', 'Crop planning', 'Crop offers'],
              },
              {
                title: 'Buyer Portal',
                description:
                  'Buyer-facing screens support demand creation, crop listings, offers and contract-related workflows.',
                items: ['Buyer dashboard', 'Crop demands', 'Buyer offers', 'Contracts'],
              },
            ].map((group) => (
              <article
                key={group.title}
                className="rounded-2xl border border-white/10 bg-[#17152B] p-8"
              >
                <h3 className="font-heading text-2xl font-semibold">
                  {group.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-[#A1A1AA]">
                  {group.description}
                </p>
                <ul className="mt-7 space-y-3">
                  {group.items.map((item) => (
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

      {/* SCREENSHOT GALLERY */}
      <section className="border-y border-white/10 bg-[#111020] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="05 / PRODUCT SCREENSHOTS"
            title="Inside KRISHI OS"
            description="Actual application screenshots showing administration, farmer operations, crop planning and marketplace interfaces."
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
                    alt={`KRISHI OS ${item.title} application screenshot`}
                    loading="lazy"
                    className="h-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                  <h3 className="text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <span className="rounded-full border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-3 py-1 text-xs text-[#C4B5FD]">
                    {item.group}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs leading-6 text-[#71717A]">
            Portfolio screenshots are prepared copies. Selected farmer, farm
            and market records have been blurred. Screenshots should be
            reviewed before public release.
          </p>
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section className="border-b border-white/10 bg-[#080817] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="06 / TECHNICAL ARCHITECTURE"
            title="A modular frontend and backend architecture"
            description="The platform separates its user interface, API services, persistent data and supporting security and testing layers."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {architecture.map((item, index) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-[#17152B] p-8"
              >
                <p className="text-sm font-semibold text-[#A78BFA]">
                  LAYER 0{index + 1}
                </p>
                <h3 className="mt-4 font-heading text-2xl font-semibold">
                  {item.title}
                </h3>
                <p className="mt-4 leading-8 text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#7C3AED]/30 bg-[#17152B] p-8 text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#A78BFA]">
              APPLICATION FLOW
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm font-medium">
              <span className="rounded-lg border border-white/10 bg-[#080817] px-5 py-3">
                React + Vite
              </span>
              <span className="text-[#A78BFA]">→</span>
              <span className="rounded-lg border border-white/10 bg-[#080817] px-5 py-3">
                Node.js + Express
              </span>
              <span className="text-[#A78BFA]">→</span>
              <span className="rounded-lg border border-white/10 bg-[#080817] px-5 py-3">
                MongoDB
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNOLOGY STACK */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="07 / TECHNOLOGY STACK"
            title="Technologies behind the platform"
            description="The core technologies used across the KRISHI OS frontend and backend."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#17152B] p-8">
              <h3 className="font-heading text-xl font-semibold">
                Frontend
              </h3>
              <div className="mt-6 flex flex-wrap gap-3">
                {['React 19', 'Vite', 'React Router', 'Axios'].map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-white/10 bg-[#080817] px-4 py-3 text-sm text-[#D4D4D8]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#17152B] p-8">
              <h3 className="font-heading text-xl font-semibold">
                Backend & Database
              </h3>
              <div className="mt-6 flex flex-wrap gap-3">
                {['Node.js', 'Express 5', 'MongoDB', 'Mongoose'].map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-white/10 bg-[#080817] px-4 py-3 text-sm text-[#D4D4D8]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#17152B] p-8">
              <h3 className="font-heading text-xl font-semibold">
                Authentication & Security
              </h3>
              <div className="mt-6 flex flex-wrap gap-3">
                {['JWT', 'bcryptjs', 'Helmet', 'CORS', 'express-validator', 'Rate Limiting'].map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-white/10 bg-[#080817] px-4 py-3 text-sm text-[#D4D4D8]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#17152B] p-8">
              <h3 className="font-heading text-xl font-semibold">
                Automated Testing
              </h3>
              <div className="mt-6 flex flex-wrap gap-3">
                {['Jest', 'Supertest'].map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-white/10 bg-[#080817] px-4 py-3 text-sm text-[#D4D4D8]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ENGINEERING DECISIONS */}
      <section className="border-y border-white/10 bg-[#111020] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="08 / ENGINEERING DECISIONS"
            title="Important architectural choices"
            description="Selected implementation patterns from the platform's agriculture intelligence and access-control architecture."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {engineeringDecisions.map((item, index) => (
              <div
                key={item.title}
                className="flex gap-5 rounded-2xl border border-white/10 bg-[#17152B] p-7"
              >
                <span className="font-heading text-2xl font-bold text-[#A78BFA]">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="font-heading text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#A1A1AA]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUALITY & LIMITATIONS */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="09 / QUALITY ENGINEERING"
              title="Testing and verification"
              description="The latest project regression and frontend build results recorded during development."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ['69', 'Backend test suites passed'],
                ['1,181', 'Backend tests passed'],
                ['0', 'Test failures'],
                ['214', 'Frontend modules transformed'],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/10 bg-[#17152B] p-6"
                >
                  <p className="font-heading text-3xl font-bold text-[#A78BFA]">
                    {value}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[#A1A1AA]">
                    {label}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs leading-6 text-[#71717A]">
              These are recorded development regression results, not
              independent third-party certification or a production uptime
              guarantee.
            </p>
          </div>

          <div>
            <SectionHeading
              eyebrow="10 / TECHNICAL REVIEW"
              title="Areas for continued improvement"
              description="The platform can continue evolving through deeper validation, operational monitoring and real-world feedback."
            />

            <div className="rounded-2xl border border-white/10 bg-[#17152B] p-7 sm:p-8">
              <div className="space-y-5">
                {[
                  'Validate agriculture intelligence outputs against field observations and domain-expert feedback.',
                  'Expand real-world validation of weather, satellite and external data availability across locations.',
                  'Continue reviewing access control and data privacy across farmer, buyer and administrative workflows.',
                  'Monitor application performance and optimize large frontend bundles as the platform grows.',
                  'Continue testing integrations and operational workflows under realistic production conditions.',
                ].map((item, index) => (
                  <div key={item} className="flex gap-4">
                    <span className="mt-1 text-[#A78BFA]">0{index + 1}</span>
                    <p className="text-sm leading-7 text-[#A1A1AA]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-28 pt-8 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#7C3AED]/30 bg-gradient-to-br from-[#241743] to-[#111020] px-7 py-16 text-center sm:px-12">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#C4B5FD]">
            EXPLORE KRISHI OS
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl font-heading text-3xl font-bold sm:text-5xl">
            Explore the future of connected agriculture.
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#A1A1AA]">
            Visit the deployed KRISHI OS application or explore more software
            projects built by JUNAID DIGITAL.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="https://krishi-os-alpha.vercel.app/"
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

export default KrishiOS
