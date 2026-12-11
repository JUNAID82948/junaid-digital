const sections = [
  {
    title: '1. Acceptance of Terms',
    content: [
      'Welcome to JUNAID DIGITAL. By accessing or using this website, you agree to these Terms & Conditions.',
      'If you do not agree with these terms, please discontinue using the website.',
    ],
  },
  {
    title: '2. About JUNAID DIGITAL',
    content: [
      'JUNAID DIGITAL is a software development studio offering digital product and technology-related services.',
      'Information on this website is provided to describe our services and capabilities. Publishing a service description does not guarantee availability, pricing or acceptance of a particular project.',
    ],
  },
  {
    title: '3. Website Usage',
    content: [
      'You agree to use this website lawfully and responsibly.',
      'You must not attempt to disrupt website functionality, gain unauthorized access, submit malicious content or use the website for fraudulent or unlawful purposes.',
    ],
  },
  {
    title: '4. Services and Project Engagement',
    content: [
      'Potential clients may contact us or submit a project quotation request through our website.',
      'Submitting an enquiry does not create a client relationship, guarantee project acceptance or constitute a binding service agreement.',
      'Project scope, deliverables, responsibilities, milestones, estimated timelines and other requirements will be discussed and confirmed separately in writing before work begins.',
    ],
  },
  {
    title: '5. Quotations and Pricing',
    content: [
      'Any pricing or quotation communicated by JUNAID DIGITAL will be based on the project requirements known at the time of preparation.',
      'A quotation is not a confirmed project agreement until the relevant scope, pricing and terms have been accepted in writing by both parties.',
      'Changes to project requirements may result in revised pricing, deliverables or timelines. Any such changes should be mutually agreed in writing.',
    ],
  },
  {
    title: '6. Payments, Cancellation and Refunds',
    content: [
      'Payment arrangements will be agreed with the client in writing before project work begins.',
      'Depending on the project, the agreed payment structure may include:',
    ],
    list: [
      'An advance payment before work begins.',
      'Milestone-based payments linked to agreed project stages.',
      'A final payment according to the agreed delivery and payment terms.',
    ],
    extra: [
      'No fixed advance percentage or universal payment schedule is promised through this website.',
      'If a project is cancelled, the parties will follow the cancellation conditions agreed in their written project agreement.',
      'Refund eligibility and amounts, if applicable, will be determined by the agreed refund terms, work already completed, project expenses and applicable law.',
      'Clients should review and confirm all payment, cancellation and refund conditions before approving a project.',
    ],
  },
  {
    title: '7. Intellectual Property',
    content: [
      'Website content, branding, logos, written materials, graphics and other original website assets may be protected by intellectual property laws.',
      'You may not copy, reproduce, distribute or commercially use our website materials without appropriate permission.',
      'Ownership, licensing and transfer of rights relating to project-specific deliverables will be defined in the applicable written project agreement.',
      'Third-party software, libraries, frameworks and assets remain subject to their respective licences and terms.',
    ],
  },
  {
    title: '8. Client Responsibilities',
    content: [
      'Clients are responsible for providing accurate project information, required content, necessary approvals and timely feedback.',
      'Clients should ensure they have the rights and permissions necessary to provide any materials, images, documents or other assets supplied for a project.',
      'Delays in receiving required information, approvals or materials may affect agreed project timelines.',
    ],
  },
  {
    title: '9. Confidentiality',
    content: [
      'Information shared during project discussions may be treated as confidential where agreed by the parties or required by applicable law.',
      'Specific confidentiality obligations, including the handling of sensitive business information, may be documented in a separate written agreement.',
      'Please do not submit passwords, payment card information or other highly sensitive credentials through public website forms.',
    ],
  },
  {
    title: '10. Limitation of Liability',
    content: [
      'We aim to keep the website information accurate and accessible, but we do not guarantee that the website will always operate without interruptions, errors or technical issues.',
      'To the extent permitted by applicable law, JUNAID DIGITAL will not be responsible for indirect or consequential losses arising solely from general use of this website.',
      'Any project-specific liability, warranties or service commitments will be governed by the applicable written project agreement and applicable law.',
      'Nothing in these terms excludes liability that cannot legally be excluded.',
    ],
  },
  {
    title: '11. Third-Party Services and Links',
    content: [
      'Our website may use or link to third-party websites, platforms or services.',
      'Third-party services operate under their own terms and privacy policies. We do not control and are not responsible for their independent content, availability or practices.',
    ],
  },
  {
    title: '12. Changes to These Terms',
    content: [
      'We may revise these Terms & Conditions when our website, services or business practices change.',
      'Updated terms will be published on this page with a revised effective date. Continued use of the website after an update constitutes acceptance where permitted by applicable law.',
    ],
  },
  {
    title: '13. Governing Law',
    content: [
      'These website terms are subject to applicable laws of India, to the extent applicable.',
      'Any project-specific dispute resolution arrangements or jurisdiction requirements may be separately agreed in the written project agreement.',
    ],
  },
  {
    title: '14. Contact Information',
    content: [
      'If you have questions about these Terms & Conditions, you can contact JUNAID DIGITAL using the details below:',
    ],
    contact: true,
  },
]

function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-[#080817] text-white">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 py-24 sm:py-28 lg:px-8">
        <div className="pointer-events-none absolute -right-32 -top-20 h-96 w-96 rounded-full bg-[#7C3AED]/20 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-6 text-sm font-semibold tracking-[0.25em] text-[#A78BFA]">
            JUNAID DIGITAL / LEGAL
          </p>

          <h1 className="font-heading text-4xl font-bold leading-tight sm:text-6xl">
            Terms & <span className="text-[#A78BFA]">Conditions.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#A1A1AA] sm:text-lg">
            Please review the terms that apply when using our website
            and exploring our software development services.
          </p>

          <p className="mt-6 text-sm text-[#71717A]">
            Effective date: December 11, 2026
          </p>
        </div>
      </section>

      {/* TERMS CONTENT */}
      <section className="px-6 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">

          <div className="mb-12 rounded-2xl border border-[#7C3AED]/20 bg-[#17152B] p-6 sm:p-8">
            <p className="text-sm leading-7 text-[#C4B5FD]">
              These terms describe general website usage and our
              approach to project enquiries, quotations, payments
              and service agreements. Specific project commitments
              will be confirmed separately in writing.
            </p>
          </div>

          <div className="space-y-12">
            {sections.map((section) => (
              <article
                key={section.title}
                className="border-b border-white/10 pb-10 last:border-0"
              >
                <h2 className="font-heading text-xl font-semibold sm:text-2xl">
                  {section.title}
                </h2>

                <div className="mt-5 space-y-4">
                  {section.content.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm leading-8 text-[#A1A1AA] sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {section.list && (
                  <ul className="mt-5 space-y-3 pl-5">
                    {section.list.map((item) => (
                      <li
                        key={item}
                        className="list-disc text-sm leading-7 text-[#A1A1AA] sm:text-base"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {section.extra && (
                  <div className="mt-5 space-y-4">
                    {section.extra.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-sm leading-8 text-[#A1A1AA] sm:text-base"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}

                {section.contact && (
                  <div className="mt-6 rounded-2xl border border-white/10 bg-[#111023] p-6">
                    <p className="font-semibold text-white">
                      JUNAID DIGITAL
                    </p>
                    <a
                      href="mailto:junaidshei123@gmail.com"
                      className="mt-3 inline-block text-sm text-[#A78BFA] transition hover:text-white"
                    >
                      junaidshei123@gmail.com
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs leading-6 text-[#71717A]">
            These terms provide general website information and are
            not a substitute for legal advice. Project-specific
            agreements may contain additional terms.
          </p>
        </div>
      </section>
    </div>
  )
}

export default TermsAndConditions
