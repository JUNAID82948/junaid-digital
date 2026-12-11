import { Link } from 'react-router-dom'
import loginImage from '../../assets/projects/smart-dukaan/01-login.jpg'
import dashboardImage from '../../assets/projects/smart-dukaan/02-dashboard.jpg'
import productsImage from '../../assets/projects/smart-dukaan/03-products.jpg'
import customersImage from '../../assets/projects/smart-dukaan/04-customers.jpg'
import subscriptionImage from '../../assets/projects/smart-dukaan/05-subscription.jpg'

const technologies = [
  'React',
  'Vite',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Mongoose',
  'JWT',
  'Cloudinary',
  'Nodemailer',
  'PDFKit',
  'QRCode',
  'ExcelJS',
]

const features = [
  {
    number: '01',
    title: 'Product & Inventory Management',
    description:
      'Manage shop products, categories, pricing, stock quantities and product information. Includes barcode-related workflows, stock adjustments and bulk product import.',
  },
  {
    number: '02',
    title: 'Point of Sale Billing',
    description:
      'A billing interface for searching products, selecting customers, managing cart quantities and preparing sales with payment and tax calculations.',
  },
  {
    number: '03',
    title: 'Sales & Invoice Management',
    description:
      'Create sales records, generate PDF invoices, retrieve invoice details and access invoice-related customer communication workflows.',
  },
  {
    number: '04',
    title: 'Customer & Supplier Management',
    description:
      'Maintain customer and supplier records to support shop operations, sales workflows and purchase management.',
  },
  {
    number: '05',
    title: 'Business Dashboard',
    description:
      'View business metrics including product, customer, supplier and sales counts, revenue, profit, expenses and net profit.',
  },
  {
    number: '06',
    title: 'Reports & Analytics',
    description:
      'Backend reporting endpoints cover sales, profit, inventory, GST, purchases, customer and supplier ledgers, with PDF and Excel export routes.',
  },
  {
    number: '07',
    title: 'Employee & Shop Management',
    description:
      'Support shop employees and roles such as Owner, Manager and Cashier, with shop-related management and access-control workflows.',
  },
  {
    number: '08',
    title: 'Low-Stock Monitoring',
    description:
      'Identify products with low inventory, review stock levels and access low-stock and out-of-stock management endpoints.',
  },
]

const architecture = [
  {
    title: 'Frontend',
    description:
      'React application built with Vite. React Router handles page navigation, while Axios communicates with backend APIs.',
  },
  {
    title: 'Backend',
    description:
      'Node.js and Express provide API routes, authentication middleware, business logic and request handling.',
  },
  {
    title: 'Database',
    description:
      'MongoDB with Mongoose models for users, shops, products, sales, customers, suppliers, purchases and related records.',
  },
  {
    title: 'External Services & Utilities',
    description:
      'Cloudinary, Nodemailer and document-generation libraries are integrated into relevant application workflows.',
  },
]

const engineeringDecisions = [
  {
    title: 'Shop-scoped data',
    description:
      'Core business records are associated with a shop, and inspected controllers resolve the relevant shop using the authenticated user and role.',
  },
  {
    title: 'Role-aware access',
    description:
      'The application defines roles including SuperAdmin, Owner, Manager and Cashier, with authentication and role middleware on inspected routes.',
  },
  {
    title: 'Server-side sale calculations',
    description:
      'The sale controller validates products, quantities, prices and payment details, then calculates discounts, taxes, totals and profit.',
  },
  {
    title: 'Stock validation',
    description:
      'Sale creation checks available inventory and uses a conditional stock update to help prevent selling more units than are available.',
  },
]

const limitations = [
  'The inspected sale-creation flow does not show a database transaction covering stock deductions and sale creation. Failure recovery and inventory consistency deserve further review.',
  'The dashboard low-stock endpoint uses a fixed quantity threshold of 10, while other product logic can use a product-specific minimum stock value.',
  'The invoice verification endpoint is public in the inspected route definition. Its intended privacy and information exposure should be reviewed.',
  'The invoice WhatsApp endpoint also appears without authentication middleware in the inspected route definition and should receive an authorization review.',
  'Backend runtime, automated test results and production security have not been independently verified as part of this case-study inspection.',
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

function SmartDukaan() {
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
              PROJECT CASE STUDY / 01
            </p>

            <h1 className="font-heading text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
              Smart Dukaan
              <span className="text-[#A78BFA]">.</span>
            </h1>

            <p className="mt-7 max-w-3xl text-lg leading-9 text-[#A1A1AA] sm:text-xl">
              A hardware shop management system designed to simplify billing,
              product management, inventory tracking and everyday business
              operations.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {['Business Management', 'Point of Sale', 'Inventory'].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[#7C3AED]/30 bg-[#7C3AED]/10 px-4 py-2 text-sm text-[#C4B5FD]"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>

            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href="https://smart-dukaan-frontend.vercel.app"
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
              <p className="mt-2 font-medium text-white">Business Software</p>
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
              title="Bringing everyday shop operations together"
              description="Smart Dukaan is a web-based shop management application focused on the operational needs of a hardware business."
            />

            <p className="leading-8 text-[#A1A1AA]">
              The application brings product management, inventory, point-of-sale
              billing, sales records, customer information, purchase workflows
              and business reporting into one system.
            </p>

            <p className="mt-5 leading-8 text-[#A1A1AA]">
              Its backend uses a shop-associated data structure, authenticated
              API routes and role-aware workflows for different shop users.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#17152B] p-8">
            <p className="text-sm font-semibold text-[#A78BFA]">
              PROJECT FOCUS
            </p>

            <div className="mt-7 space-y-6">
              {[
                'Product and inventory operations',
                'Billing and sales workflows',
                'Customer and supplier records',
                'Business reporting and visibility',
                'Shop and employee management',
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

      {/* PROBLEM AND SOLUTION */}
      <section className="border-y border-white/10 bg-[#111020] px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#17152B] p-8 sm:p-10">
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#A78BFA]">
              THE CHALLENGE
            </p>
            <h2 className="font-heading text-3xl font-bold">
              Disconnected shop workflows.
            </h2>
            <p className="mt-6 leading-8 text-[#A1A1AA]">
              Shop operations involve several connected activities: maintaining
              product information, checking stock, preparing bills, recording
              sales and reviewing business performance. Managing these workflows
              separately can make everyday operations harder to organize.
            </p>
          </div>

          <div className="rounded-2xl border border-[#7C3AED]/30 bg-gradient-to-br from-[#21183B] to-[#17152B] p-8 sm:p-10">
            <p className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#C4B5FD]">
              THE APPROACH
            </p>
            <h2 className="font-heading text-3xl font-bold">
              One connected management system.
            </h2>
            <p className="mt-6 leading-8 text-[#D4D4D8]">
              Smart Dukaan provides connected application workflows for
              inventory, billing, sales, customers, purchases and reporting,
              supported by a React frontend and an Express API backend.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="02 / CORE CAPABILITIES"
            title="Features built around shop operations"
            description="A closer look at the major workflows identified in the inspected application source code."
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

      {/* BILLING WORKFLOW */}
      <section className="border-y border-white/10 bg-[#111020] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="03 / BILLING WORKFLOW"
            title="From product selection to invoice"
            description="The inspected billing frontend and sales controller implement the following workflow."
          />

          <div className="grid gap-4 md:grid-cols-5">
            {[
              ['01', 'Find products', 'Search products using available product information and barcode-related fields.'],
              ['02', 'Build cart', 'Select products, enter quantities and validate available stock.'],
              ['03', 'Calculate sale', 'Process pricing, discounts, GST and payment amounts.'],
              ['04', 'Create invoice', 'Submit the sale and generate an invoice PDF.'],
              ['05', 'Share invoice', 'Access invoice details and customer communication workflows.'],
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

      {/* DASHBOARD */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="04 / BUSINESS DASHBOARD"
              title="Operational visibility through reporting"
              description="The dashboard controller calculates business metrics using shop-related records."
            />

            <ul className="space-y-4">
              {[
                'Total products, customers and suppliers',
                'Total sales and revenue',
                'Profit, expenses and net profit',
                'Recent sales and invoice details',
                'Top-selling products and revenue',
                'Low-stock inventory information',
              ].map((item) => (
                <li key={item} className="flex gap-3 text-sm text-[#D4D4D8]">
                  <span className="text-[#A78BFA]">✦</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#17152B] p-7 sm:p-9">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-xs tracking-widest text-[#A78BFA]">
                  DASHBOARD MODULE
                </p>
                <h3 className="mt-2 font-heading text-xl font-semibold">
                  Business Overview
                </h3>
              </div>
              <span className="rounded-lg border border-white/10 px-3 py-2 text-xs text-[#A1A1AA]">
                UI concept
              </span>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-4">
              {[
                'Products',
                'Customers',
                'Sales',
                'Revenue',
                'Profit',
                'Expenses',
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/10 bg-[#080817] p-5"
                >
                  <div className="mb-4 h-2 w-8 rounded-full bg-[#7C3AED]" />
                  <p className="text-sm text-[#A1A1AA]">{item}</p>
                  <p className="mt-2 text-xs text-[#71717A]">
                    Dashboard metric
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-xs leading-6 text-[#71717A]">
              Illustrative representation of available dashboard metrics, not
              a screenshot or live business data.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECT SCREENSHOTS GALLERY */}
      <section className="bg-[#080817] px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-[#A78BFA]">
            PRODUCT SCREENSHOTS
          </p>
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            Inside Smart Dukaan
          </h2>
          <p className="mb-12 max-w-2xl text-sm leading-7 text-[#A1A1AA] sm:text-base">
            A look at the application's interface and key management screens.
          </p>

          <div className="grid gap-6 sm:grid-cols-2">
            {[
              { title: 'Login Interface', image: loginImage },
              { title: 'Business Dashboard', image: dashboardImage },
              { title: 'Product Management', image: productsImage },
              { title: 'Customer Management', image: customersImage },
              { title: 'Subscription Management', image: subscriptionImage },
            ].map((item) => (
              <article
                key={item.title}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#17152B]"
              >
                <div className="overflow-hidden bg-[#111020]">
                  <img
                    src={item.image}
                    alt={`Smart Dukaan ${item.title} screenshot`}
                    loading="lazy"
                    className="h-auto w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
                <h3 className="px-5 py-4 text-base font-semibold text-white">
                  {item.title}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section className="border-y border-white/10 bg-[#111020] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="05 / TECHNICAL ARCHITECTURE"
            title="A separate frontend and backend"
            description="The application separates its user interface, API layer and persistent data storage."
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
                React Frontend
              </span>
              <span className="text-[#A78BFA]">→</span>
              <span className="rounded-lg border border-white/10 bg-[#080817] px-5 py-3">
                Express API
              </span>
              <span className="text-[#A78BFA]">→</span>
              <span className="rounded-lg border border-white/10 bg-[#080817] px-5 py-3">
                MongoDB
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="06 / TECHNOLOGY STACK"
            title="Tools behind the application"
            description="Technologies verified in the project dependencies and inspected source code."
          />

          <div className="flex flex-wrap gap-3">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-xl border border-white/10 bg-[#17152B] px-5 py-3 text-sm text-[#D4D4D8] transition hover:border-[#7C3AED]/60 hover:text-[#C4B5FD]"
              >
                {technology}
              </span>
            ))}
          </div>
          <p className="mt-6 text-xs leading-6 text-[#71717A]">
            Listed technologies are present in the inspected project
            dependencies. Their presence does not imply that every package is
            used in every application workflow.
          </p>
        </div>
      </section>

      {/* ENGINEERING */}
      <section className="border-y border-white/10 bg-[#111020] px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="07 / ENGINEERING DECISIONS"
            title="Important implementation choices"
            description="Selected engineering patterns identified during source-code inspection."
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

      {/* LIMITATIONS */}
      <section className="px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="08 / TECHNICAL REVIEW"
            title="Limitations and areas for improvement"
            description="A responsible engineering case study should also identify areas that deserve further review."
          />

          <div className="rounded-2xl border border-white/10 bg-[#17152B] p-7 sm:p-10">
            <div className="space-y-6">
              {limitations.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <span className="mt-1 text-[#A78BFA]">!</span>
                  <p className="text-sm leading-7 text-[#A1A1AA]">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-28 pt-8 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#7C3AED]/30 bg-gradient-to-br from-[#241743] to-[#111020] px-7 py-16 text-center sm:px-12">
          <p className="text-xs font-semibold tracking-[0.25em] text-[#C4B5FD]">
            EXPLORE THE PROJECT
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl font-heading text-3xl font-bold sm:text-5xl">
            Interested in seeing Smart Dukaan in action?
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#A1A1AA]">
            Explore the deployed application or discover more projects from
            JUNAID DIGITAL.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a
              href="https://smart-dukaan-frontend.vercel.app"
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

export default SmartDukaan
