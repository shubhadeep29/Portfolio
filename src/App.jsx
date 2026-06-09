import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import PageFrame from './components/layout/PageFrame'
import NoiseOverlay from './components/layout/NoiseOverlay'
import FloatingActions from './components/layout/FloatingActions'
import ScrollProgress from './components/layout/ScrollProgress'
import PortfolioPage from './pages/PortfolioPage'
import ProjectsPage from './pages/ProjectsPage'

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route index element={<PortfolioPage />} />
        <Route path="projects" element={<ProjectsPage />} />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <HashRouter>
      <ThemeProvider>
        <NoiseOverlay />
        <PageFrame />
        <ScrollProgress />
        <AnimatedRoutes />
        <FloatingActions />
      </ThemeProvider>
    </HashRouter>
  )
}
