import "./About.css";

export default function About() {
  return (
    <section className="about-section scroll-mt-20" id="about">
      <div className="container about-container">

        <div className="about-left">
          <small className="welcome-text">
            Welcome to <span className="mobile-block">my portfolio website!</span>
          </small>

          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            Hi, I'm <span className="text-blue-600">Yash Malavade</span>
          </h1>

          <div className="role-animated">
            <span className="role">Full Stack Developer</span>
            <span className="role">Web Developer</span>
            <span className="role">MERN Stack Developer</span>
          </div>


          <p className="text-gray-700 leading-relaxed max-w-xl">
            Computer Science graduate passionate about building scalable, high-performance
            web applications. Experienced in Java, JavaScript, React, Express.js, Node.js, MongoDB,
            and MySQL with strong focus on clean code, performance, and real-world problem solving.
          </p>

          <div className="btn-group">
            <a
              href="/Yash_Malavade_Mern_Full_Stack_9527636626_.pdf"
              className="btn primary-btn"
            >
              Download CV
            </a>

            <a href="#contact" className="btn secondary-btn">
              Stay in Touch
            </a>
          </div>
        </div>

        <div className="about-right">
          <img src="/portfolio_image2.jpg" className="about-img" alt="about" />
        </div>

      </div>
    </section>
  );
}
