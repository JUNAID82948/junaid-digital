import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom'

import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Services from './pages/Services.jsx'
import Process from './pages/Process.jsx'
import Technologies from './pages/Technologies.jsx'
import Contact from './pages/Contact.jsx'
import Quote from './pages/Quote.jsx'
import PrivacyPolicy from './pages/PrivacyPolicy.jsx'
import TermsAndConditions from './pages/TermsAndConditions.jsx'
import Projects from './pages/Projects.jsx'
import SmartDukaan from './pages/projects/SmartDukaan.jsx'
import KrishiOS from './pages/projects/KrishiOS.jsx'
import MediCare from './pages/projects/MediCare.jsx'
import WEDORA from './pages/projects/WEDORA.jsx'

function PagePlaceholder({ title }) {
  return (
    <section className="flex min-h-[65vh] flex-col items-center justify-center bg-[#080817] px-6 text-center text-white">
      <p className="mb-4 text-sm tracking-widest text-[#A78BFA]">
        JUNAID DIGITAL
      </p>

      <h1 className="mb-4 text-4xl font-bold">{title}</h1>

      <p className="mb-8 text-[#A1A1AA]">
        This page is under development.
      </p>

      <Link
        to="/"
        className="rounded-lg bg-[#7C3AED] px-6 py-3 text-white transition-colors hover:bg-[#6D28D9]"
      >
        Back to Home
      </Link>
    </section>
  )
}

function ProjectCaseStudy() {
  const { slug } = useParams()

  return <PagePlaceholder title={`Project: ${slug}`} />
}

function NotFound() {
  return <PagePlaceholder title="404 - Page Not Found" />
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/about"
              element={<About />}
            />

            <Route
              path="/services"
              element={<Services />}
            />

            <Route path="/projects" element={<Projects />} />

            {/* Smart Dukaan Dedicated Case Study */}
            <Route
              path="/projects/smart-dukaan"
              element={<SmartDukaan />}
            />

            {/* KRISHI OS Dedicated Case Study */}
            <Route
              path="/projects/krishi-os"
              element={<KrishiOS />}
            />

            {/* MediCare Dedicated Case Study */}
            <Route
              path="/projects/medicare"
              element={<MediCare />}
            />

            {/* WEDORA Dedicated Case Study */}
            <Route
              path="/projects/wedora"
              element={<WEDORA />}
            />

            {/* Other Project Case Studies */}
            <Route
              path="/projects/:slug"
              element={<ProjectCaseStudy />}
            />

            <Route
              path="/process"
              element={<Process />}
            />

            <Route
              path="/technologies"
              element={<Technologies />}
            />

            <Route
              path="/contact"
              element={<Contact />}
            />

            <Route
              path="/quote"
              element={<Quote />}
            />

            <Route
              path="/privacy-policy"
              element={<PrivacyPolicy />}
            />

            <Route
              path="/terms-and-conditions"
              element={<TermsAndConditions />}
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App