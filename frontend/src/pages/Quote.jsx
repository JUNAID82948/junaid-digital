import { useState } from 'react'
import emailjs from '@emailjs/browser'

const initialForm = {
  from_name: '',
  from_email: '',
  phone: '',
  project_name: '',
  service: '',
  budget: '',
  timeline: '',
  subject: '',
  message: '',
  additional_requirements: '',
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
  '$10,000 – $25,000',
  '$25,000+',
  'Not sure yet',
]

const timelines = [
  'Within 2 weeks',
  '2–4 weeks',
  '1–2 months',
  '2–3 months',
  '3–6 months',
  'Flexible / Not decided',
]

function Quote() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [feedback, setFeedback] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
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
      setFeedback(
        'Thank you! Your project request has been submitted successfully. We will review your requirements and get back to you.',
      )
      setForm(initialForm)
    } catch (error) {
      console.error('Quote form submission failed:', error)

      setStatus('error')
      setFeedback(
        'We could not submit your request right now. Please try again or contact us by email.',
      )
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
            START A PROJECT / REQUEST A QUOTE
          </p>

          <h1 className="max-w-4xl font-heading text-4xl font-bold leading-tight sm:text-6xl lg:text-7xl">
            Tell us what you want to
            <span className="text-[#A78BFA]"> build.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-base leading-8 text-[#A1A1AA] sm:text-lg">
            Share your project requirements, goals and expectations.
            We&apos;ll review the details and explore a suitable direction
            for your digital product.
          </p>
        </div>
      </section>

      {/* QUOTE FORM */}
      <section className="px-6 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-5xl">

          <div className="mb-12 max-w-3xl">
            <p className="mb-5 text-sm font-semibold tracking-[0.2em] text-[#A78BFA]">
              01 / PROJECT REQUIREMENTS
            </p>

            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              Let&apos;s understand your project.
            </h2>

            <p className="mt-5 leading-8 text-[#A1A1AA]">
              Provide as much detail as you can. This information will
              help us understand your requirements and prepare an
              appropriate project discussion.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[#111023] p-6 sm:p-10">

            <form onSubmit={handleSubmit} className="space-y-9">

              {/* CLIENT INFORMATION */}
              <div>
                <h3 className="mb-6 text-lg font-semibold text-white">
                  Client Information
                </h3>

                <div className="grid gap-6 sm:grid-cols-2">

                  <label className="block text-sm font-medium">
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

                  <label className="block text-sm font-medium">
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

                  <label className="block text-sm font-medium sm:col-span-2">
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

                </div>
              </div>

              <div className="border-t border-white/10" />

              {/* PROJECT INFORMATION */}
              <div>
                <h3 className="mb-6 text-lg font-semibold text-white">
                  Project Information
                </h3>

                <div className="grid gap-6 sm:grid-cols-2">

                  <label className="block text-sm font-medium sm:col-span-2">
                    Project Name *
                    <input
                      className={inputClass}
                      type="text"
                      name="project_name"
                      placeholder="Enter your project name"
                      value={form.project_name}
                      onChange={handleChange}
                      maxLength={150}
                      required
                    />
                  </label>

                  <label className="block text-sm font-medium">
                    Required Service *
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

                  <label className="block text-sm font-medium">
                    Estimated Budget *
                    <select
                      className={inputClass}
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select your budget</option>
                      {budgets.map((budget) => (
                        <option key={budget} value={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-sm font-medium">
                    Expected Timeline *
                    <select
                      className={inputClass}
                      name="timeline"
                      value={form.timeline}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select timeline</option>
                      {timelines.map((timeline) => (
                        <option key={timeline} value={timeline}>
                          {timeline}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-sm font-medium">
                    Project Subject *
                    <input
                      className={inputClass}
                      type="text"
                      name="subject"
                      placeholder="Brief project title"
                      value={form.subject}
                      onChange={handleChange}
                      maxLength={150}
                      required
                    />
                  </label>

                </div>
              </div>

              <div className="border-t border-white/10" />

              {/* PROJECT DESCRIPTION */}
              <div>
                <h3 className="mb-6 text-lg font-semibold text-white">
                  Project Description
                </h3>

                <div className="space-y-6">

                  <label className="block text-sm font-medium">
                    Describe Your Project *
                    <textarea
                      className={`${inputClass} min-h-40 resize-y`}
                      name="message"
                      placeholder="Explain your project idea, its purpose, target users and important features..."
                      value={form.message}
                      onChange={handleChange}
                      minLength={10}
                      maxLength={5000}
                      required
                    />
                  </label>

                  <label className="block text-sm font-medium">
                    Additional Requirements
                    <textarea
                      className={`${inputClass} min-h-32 resize-y`}
                      name="additional_requirements"
                      placeholder="Mention any preferred technologies, integrations, design references or other requirements..."
                      value={form.additional_requirements}
                      onChange={handleChange}
                      maxLength={3000}
                    />
                  </label>

                </div>
              </div>

              {/* FEEDBACK */}
              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-xl border p-4 text-sm leading-7 ${
                    status === 'success'
                      ? 'border-green-500/30 bg-green-500/10 text-green-300'
                      : 'border-red-500/30 bg-red-500/10 text-red-300'
                  }`}
                >
                  {feedback}
                </div>
              )}

              {/* SUBMIT */}
              <div className="border-t border-white/10 pt-8">

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex w-full items-center justify-center rounded-xl bg-[#7C3AED] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#6D28D9] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === 'loading'
                    ? 'Submitting Project...'
                    : 'Submit Quote Request →'}
                </button>

                <p className="mt-5 max-w-2xl text-xs leading-6 text-[#71717A]">
                  Your project information will be used to review and
                  respond to your inquiry. Submitting this form does not
                  constitute a confirmed quotation or project agreement.
                </p>

              </div>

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
            Every great product starts with a conversation.
          </h2>

          <p className="mt-6 leading-8 text-[#A1A1AA]">
            Share your vision. Let&apos;s explore the possibilities
            together.
          </p>

        </div>
      </section>

    </div>
  )
}

export default Quote
