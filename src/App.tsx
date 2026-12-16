import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import { useHashLanding } from './hooks/useHashLanding'
import { useReveal } from './hooks/useReveal'

const ClientStrip = lazy(() => import('./components/sections/ClientStrip'))
const Promise_ = lazy(() => import('./components/sections/Promise'))
const About = lazy(() => import('./components/sections/About'))
const Services = lazy(() => import('./components/sections/Services'))
const Work = lazy(() => import('./components/sections/Work'))
const Engagements = lazy(() => import('./components/sections/Engagements'))
const Process = lazy(() => import('./components/sections/Process'))
const Industries = lazy(() => import('./components/sections/Industries'))
const TechStack = lazy(() => import('./components/sections/TechStack'))
const Faq = lazy(() => import('./components/sections/Faq'))
const Founder = lazy(() => import('./components/sections/Founder'))
const ContactFooter = lazy(() => import('./components/sections/ContactFooter'))

const Privacy = lazy(() => import('./pages/Privacy'))
const Terms = lazy(() => import('./pages/Terms'))

function HomePage() {
  useHashLanding()
  useReveal()
  return (
    <>
      {/* The column rules behind the page, drawn once. */}
      <div className="rules" aria-hidden="true">
        <div>
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className={i >= 4 ? 'hidden lg:block' : undefined} />
          ))}
        </div>
      </div>

      <Navbar />
      <main className="relative">
        <Hero />
        <Suspense fallback={null}>
          <ClientStrip />
          <Promise_ />
          <About />
          <Services />
          <Work />
          <Engagements />
          <Process />
          <Industries />
          <TechStack />
          <Faq />
          <Founder />
          <ContactFooter />
        </Suspense>
      </main>
    </>
  )
}

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}
