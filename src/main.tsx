import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles/index.css'
import Layout from './layouts/Layout'
import Home from './pages/Home'

const Expertise = lazy(() => import('./pages/Expertise'))
const Projects = lazy(() => import('./pages/Projects'))
const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'))
const Architecture = lazy(() => import('./pages/Architecture'))
const Analytics = lazy(() => import('./pages/Analytics'))
const Experience = lazy(() => import('./pages/Experience'))
const Contact = lazy(() => import('./pages/Contact'))
const Privacy = lazy(() => import('./pages/Privacy'))
const NotFound = lazy(() => import('./pages/NotFound'))

const Fallback = () => (
  <div className="container-x section" aria-busy="true"><div className="skeleton h-10 w-1/2" /><div className="skeleton mt-4 h-64 w-full" /></div>
)

// 404.html is a copy of index.html (see scripts/postbuild.mjs) so direct navigation works on GitHub Pages.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Suspense fallback={<Fallback />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="expertise" element={<Expertise />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:id" element={<CaseStudyPage />} />
            <Route path="architecture" element={<Architecture />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="experience" element={<Experience />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
)
