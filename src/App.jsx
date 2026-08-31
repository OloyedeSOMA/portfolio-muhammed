import NavBar from './Components/NavBar'
import HeroSection from './Components/HeroSection'
import AboutSection from './Components/AboutSection'
import ExperienceSection from './Components/ExperienceSection'
import EducationSection from './Components/EducationSection'
import TechStackSection from './Components/TechStackSection'
import ProjectsSection from './Components/ProjectsSection'
import Footer from './Components/Footer'

function App() {
  return (
    <div className="bg-ink-950 min-h-screen font-body">
      <NavBar />
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <EducationSection />
      <TechStackSection />
      <ProjectsSection />
      <Footer />
    </div>
  )
}

export default App
