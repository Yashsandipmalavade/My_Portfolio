import { useTheme } from "./Theme";
import "./About.css";
export default function Navbar() {
  const { btnname, comboevent } = useTheme()
  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur shadow z-50">
      <div className="px-6 py-3 flex flex-col md:flex-row justify-between items-center dark:bg-gray-900">
        {/* <a class="navbar-brand" href="/"><i class="uil uil-user"></i>Yash Malavade</a> 

        <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        */}
        <a className="text-gray-800 hover:text-blue-600">
          <h1 className="text-2xl ml-3 font-bold text-blue-600 hover:text-white">👨‍💻 Yash Malavade</h1> 
        </a>
      <div className="space-x-6">
        <a href="#about" className="text-xl text-white hover:text-blue-600 font-medium transition">About</a>
        <a href="#skills" className="text-xl text-white hover:text-blue-600 font-medium transition">Skills</a>
        <a href="#resume" className="text-xl text-white hover:text-blue-600 font-medium transition">Resume</a>
        <a href="#Soft_Skills" className="text-xl text-white hover:text-blue-600 font-medium transition">Soft_Skills</a>
        <a href="#projects" className="text-xl text-white hover:text-blue-600 font-medium transition">Projects</a>
        <a href="#contact" className="text-xl text-white hover:text-blue-600 font-medium transition">Contact</a>
      </div>
      <div onClick={comboevent} className="btn secondary-btn space-x-6 text-white  font-medium transition">
        <button >{btnname}</button>
      </div>
    </div>
    </nav >
  );
}
