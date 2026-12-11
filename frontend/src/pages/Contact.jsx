import { useState } from 'react'
import emailjs from '@emailjs/browser'

const initialForm = {
  from_name: '',
  from_email: '',
  phone: '',
  service: '',
  budget: '',
  subject: '',
  message: '',
}

const services = [
  'Full-Stack Web Development',
  'Custom Software Development',
  'AI & Machine Learning',
  'Business Process Automation',
  'E-commerce Development',
  'SaaS Application Development',
  'Other',
]

const budgets = [
  'Under $500',
  '$500 – $1,000',
  '$1,000 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
  'Not sure yet',
]

function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('loading')
    setFeedback('')

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        {
          publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
        },
      )

      setStatus('success')
      setFeedback('Thank you! Your inquiry has been sent successfully. We will get back to you soon.')
      setForm(initialForm)
    } catch (error) {
      console.error('EmailJS submission failed:', error)
      setStatus('error')
      setFeedback('We could not send your message right now. Please try again or contact us by email.')
    }
  }

  const inputClass =
    'mt-2 w-full rounded-xl border border-white/10 bg-[#080817] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#71717A] focus:border-[#A78BFA] focus:ring-2 focus:ring-[#7C3AED]/20'

  return (
    <div className="overflow-hidden bg-[#080817] text-white">
      {/* HERO */}
      <section className="relative border-b border-white/10 px-6 py-24 sm:py-32 lg:px-8">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#7C3AED]/20 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-sm font-semibold tracking-[0.25em] text-[#A78BFA]">
            LET&apos;S CONNECT / CONTACT
          </p>

          <h1 className="max-w-4xl font-heading text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            Let&apos;s discuss your
            <span className="text-[#A78BFA]"> next big idea.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#A1A1AA] sm:text-lg">
            Tell us about your project, business requirements or product idea.
            We&apos;d love to understand what you want to build.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="px-6 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <aside>
            <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-[#A78BFA]">
              01 / START A CONVERSATION
            </p>

            <h2 className="font-heading text-3xl font-bold leading-tight sm:text-4xl">
              Have a project in mind?
            </h2>

            <p className="mt-6 leading-8 text-[#A1A1AA]">
              Share your goals and requirements. We&apos;ll review your
              inquiry and discuss a suitable direction for your project.
            </p>

            <div className="mt-10 rounded-2xl border border-white/10 bg-[#111023] p-6">
              <span className="text-sm font-semibold text-[#A78BFA]">
                EMAIL
              </span>

              <a
                href="mailto:junaidshei123kh@gmail.com"
                className="mt-3 block break-all text-base text-white transition hover:text-[#C4B5FD]"
              >
                junaidshei123kh@gmail.com
              </a>
              <p className="mt-3 text-sm leading-6 text-[#A1A1AA]">
                For project inquiries and business discussions.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-[#111023] p-6">
              <span className="text-sm font-semibold text-[#A78BFA]">
                OUR APPROACH
              </span>
              <p className="mt-3 leading-7 text-[#A1A1AA]">
                Understand your requirements, explore the possibilities and
                identify an appropriate technical direction.
              </p>
            </div>
          </aside>

          {/* CONTACT FORM */}
          <div className="rounded-3xl border border-white/10 bg-[#111023] p-6 sm:p-9">
            <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-[#A78BFA]">
              02 / PROJECT INQUIRY
            </p>

            <h2 className="font-heading text-2xl font-bold sm:text-3xl">
              Tell us about your project.
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#A1A1AA]">
              Fill in the details below. Fields marked with * are required.
            </p>

            <form onSubmit={handleSubmit} className="mt-9 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block text-sm font-medium text-white">
                  Full Name *
                  <input
                    className={inputClass}
                    type="text"
                    name="from_name"
                    placeholder="Your full name"
                    value={form.from_name}
                    onChange={handleChange}
                    autoComplete="name"
                    maxLength={100}
                    required
                  />
                </label>

                <label className="block text-sm font-medium text-white">
                  Email Address *
                  <input
                    className={inputClass}
                    type="email"
                    name="from_email"
                    placeholder="you@example.com"
                    value={form.from_email}
                    onChange={handleChange}
                    autoComplete="email"
                    maxLength={254}
                    required
                  />
                </label>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block text-sm font-medium text-white">
                  Phone Number
                  <input
                    className={inputClass}
                    type="tel"
                    name="phone"
                    placeholder="Your contact number"
                    value={form.phone}
                    onChange={handleChange}
                    autoComplete="tel"
                    maxLength={30}
                  />
                </label>

                <label className="block text-sm font-medium text-white">
                  Service Required *
                  <select
                    className={inputClass}
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block text-sm font-medium text-white">
                  Estimated Budget
                  <select
                    className={inputClass}
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                  >
                    <option value="">Select your budget</option>
                    {budgets.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-sm font-medium text-white">
                  Project Subject *
                  <input
                    className={inputClass}
                    type="text"
                    name="subject"
                    placeholder="What would you like to build?"
                    value={form.subject}
                    onChange={handleChange}
                    maxLength={150}
                    required
                  />
                </label>
              </div>

              <label className="block text-sm font-medium text-white">
                Project Details *
                <textarea
                  className={`${inputClass} min-h-36 resize-y`}
                  name="message"
                  placeholder="Tell us about your idea, requirements and goals..."
                  value={form.message}
                  onChange={handleChange}
                  minLength={10}
                  maxLength={5000}
                  required
                />
              </label>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl border p-4 text-sm leading-6 ${
                    status === 'success'
                      ? 'border-green-500/30 bg-green-500/10 text-green-300'
                      : 'border-red-500/30 bg-red-500/10 text-red-300'
                  }`}
                >
                  {feedback}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex w-full items-center justify-center rounded-xl bg-[#7C3AED] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#6D28D9] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === 'loading' ? 'Sending Inquiry...' : 'Send Project Inquiry →'}
              </button>

              <p className="text-xs leading-6 text-[#71717A]">
                Your information will be used to respond to your project
                inquiry.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="border-t border-white/10 px-6 py-20 text-center lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-[#A78BFA]">
            JUNAID DIGITAL
          </p>

          <h2 className="font-heading text-3xl font-bold sm:text-5xl">
            Let&apos;s build something meaningful.
          </h2>

          <p className="mt-6 leading-8 text-[#A1A1AA]">
            Every valuable product starts with understanding the problem.
            Tell us what you have in mind.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Contact
