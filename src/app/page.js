import Navbar from "@/components/Navbar"
import Banner from "@/components/Banner"
import Projects from "@/components/Projects"
import TechStack from "@/components/Techstack"
import About from "@/components/About"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

function Home() {
  return (
    <div className="w-full max-w-[1600px] mx-auto overflow-hidden">
      <Banner />
      <Projects />
      <TechStack />
      <About />
      <Contact />
      <Footer />
    </div>
  )
}

export default Home