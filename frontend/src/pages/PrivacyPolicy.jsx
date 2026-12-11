const sections = [
  {
    title: '1. Introduction',
    content: [
      'Welcome to JUNAID DIGITAL. We respect your privacy and are committed to handling the personal information you share with us responsibly.',
      'This Privacy Policy explains what information we collect through our website, how we use it, and how you can contact us about your information.',
    ],
  },
  {
    title: '2. Information We Collect',
    content: [
      'When you contact us or submit a project quotation request, we may collect information that you voluntarily provide, including:',
    ],
    list: [
      'Your name and email address.',
      'Your phone number, if provided.',
      'Your project name and the services you are interested in.',
      'Your estimated budget and expected project timeline.',
      'Your project description, messages and additional requirements.',
    ],
  },
  {
    title: '3. How We Use Your Information',
    content: [
      'We use the information submitted through our website for legitimate business communication and project-related purposes, including:',
    ],
    list: [
      'Responding to contact messages and project enquiries.',
      'Understanding your project requirements.',
      'Discussing potential services, timelines and budgets.',
      'Preparing and communicating project proposals or quotations.',
      'Following up on enquiries when necessary.',
    ],
  },
  {
    title: '4. EmailJS and Third-Party Services',
    content: [
      'Our Contact and Get a Quote forms use EmailJS to transmit submitted information to our business email inbox.',
      'When you submit a form, the information you provide is processed through EmailJS for email delivery. EmailJS is a third-party service and its own privacy practices may also apply.',
      'You can review the EmailJS privacy information on its official website before submitting personal information.',
    ],
  },
  {
    title: '5. Sharing of Information',
    content: [
      'We do not sell personal information submitted through our enquiry forms.',
      'Information may be processed by service providers involved in delivering website form submissions, such as EmailJS. We may also disclose information when required by applicable law or a valid legal request.',
    ],
  },
  {
    title: '6. Data Security',
    content: [
      'We take reasonable care when handling information submitted through our website. However, no method of internet transmission or electronic storage can be guaranteed to be completely secure.',
      'Please avoid submitting passwords, payment card details, government identification numbers or other highly sensitive information through our enquiry forms.',
    ],
  },
  {
    title: '7. Data Retention',
    content: [
      'Enquiry information may remain in our business email inbox and related service records for as long as needed to respond to enquiries, manage business communications or meet applicable legal obligations.',
      'Specific retention periods may depend on the nature of the enquiry and applicable requirements.',
    ],
  },
  {
    title: '8. Your Privacy Choices',
    content: [
      'You may contact us to ask about personal information you have submitted through our website or to request correction or deletion where applicable law provides that right.',
      'We may need to verify your request before taking action. Certain information may need to be retained where required by law or for legitimate business purposes.',
    ],
  },
  {
    title: '9. External Websites',
    content: [
      'Our website may contain links to external websites or third-party services. We are not responsible for the privacy practices or content of those external websites. We encourage you to review their privacy policies separately.',
    ],
  },
  {
    title: '10. Changes to This Policy',
    content: [
      'We may update this Privacy Policy when our website, services or information-handling practices change. The updated version will be published on this page with a revised effective date.',
    ],
  },
  {
    title: '11. Contact Us',
    content: [
      'If you have questions or concerns about this Privacy Policy or information submitted through our website, you can contact us at:',
    ],
    contact: true,
  },
]

function PrivacyPolicy() {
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
            Privacy <span className="text-[#A78BFA]">Policy.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[#A1A1AA] sm:text-lg">
            Your privacy matters. Learn how information submitted through
            our website is collected, used and handled.
          </p>

          <p className="mt-6 text-sm text-[#71717A]">
            Effective date: December 11, 2026
          </p>
        </div>
      </section>

      {/* POLICY CONTENT */}
      <section className="px-6 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 rounded-2xl border border-[#7C3AED]/20 bg-[#17152B] p-6 sm:p-8">
            <p className="text-sm leading-7 text-[#C4B5FD]">
              This policy describes the information practices currently
              known for the JUNAID DIGITAL website, particularly its
              Contact and Get a Quote forms.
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
            This page provides general information about our website
            privacy practices and is not a substitute for legal advice.
          </p>
        </div>
      </section>
    </div>
  )
}

export default PrivacyPolicy
