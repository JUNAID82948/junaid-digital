import { Link } from 'react-router-dom'

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Projects', path: '/projects' },
  { name: 'Our Process', path: '/process' },
  { name: 'Contact', path: '/contact' },
]

const services = [
  'Full-Stack Web Development',
  'Custom Software Development',
  'AI & Machine Learning',
  'Business Process Automation',
  'E-commerce Development',
  'SaaS Application Development',
]

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080817]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          <div>
            <Link to="/" className="text-xl font-bold text-white">
              JUNAID<span className="text-[#A78BFA]"> DIGITAL</span>.
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#A1A1AA]">
              Building Intelligent Digital Products for a Smarter World.
            </p>

            <p className="mt-4 text-sm text-[#A1A1AA]">
              Software Development Studio
            </p>
          </div>

          <div>
            <h2 className="mb-5 text-base font-semibold text-white">
              Quick Links
            </h2>

            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-[#A1A1AA] transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-base font-semibold text-white">
              Our Services
            </h2>

            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-sm text-[#A1A1AA]">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-base font-semibold text-white">
              Let&apos;s Connect
            </h2>

            <p className="text-sm leading-7 text-[#A1A1AA]">
              Have a project in mind? Let&apos;s discuss how we can build
              something valuable together.
            </p>

            <Link
              to="/quote"
              className="mt-5 inline-flex rounded-lg bg-[#7C3AED] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6D28D9]"
            >
              Start a Project
            </Link>
          </div>

        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} JUNAID DIGITAL. All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link
              to="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms-and-conditions"
              className="transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
