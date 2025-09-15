import { About } from "./components/About"
import { Contact } from "./components/Contact"
import { FloatingNav } from "./components/FloatingNav"
import { Footer } from "./components/Footer"
import { Hero } from "./components/Hero"
import { Projects } from "./components/Projects"

function App() {
  return (
    <div className="bg-black w-full min-h-screen">
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Footer />
      <FloatingNav />
    </div>
  )
}

export default App
