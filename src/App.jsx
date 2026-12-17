import NavBar from './Components/NavBar'
import HeroSection from './Components/HeroSection'
import ProjectsSection from './Components/ProjectsSection'
import ExperienceSection from './Components/ExperienceSection'
import AboutSection from './Components/AboutSection'
import Footer from './Components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <NavBar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <ExperienceSection />
        <AboutSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
