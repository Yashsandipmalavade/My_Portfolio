import React from 'react'
import Navbar from './components/Navbar'
import About from './components/About'
import Skills from './components/Skills'
import Resume from './components/Resume'
import Projects from './components/Projects'
import ContactForm from './components/ContactForm'
import Footer from './components/footer'
import { useTheme } from './components/Theme'
import Softskills from './components/Softskills'

export default function App() {
  const {theme}=useTheme()
  return (
    <div className="min-h-screen" style={{color:theme=="light"?'black':"white",backgroundColor:theme=="light"?'white':"black"}}>
      <Navbar />
      <main>
        <About />
        <Skills />
        <Resume />
        <Softskills/>
        <Projects />
        <ContactForm />
      </main>
      <Footer/>
    </div>
  )
}