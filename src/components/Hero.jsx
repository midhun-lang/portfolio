export default function Hero() {
  return (
    <section className="hero" id="home">
      <h1>
        Hi, I'm <span>Midhun</span>
      </h1>

      <h3>Full Stack Developer</h3>

      <p>
        I build scalable web applications using React, Node.js and modern web technologies.
        I enjoy turning ideas into real products.
      </p>

      <div className="buttons">
        <a href="#projects">
          <button>View Projects</button>
        </a>

        <a href="#contact">
          <button className="secondary">Hire Me</button>
        </a>

        <a href="/resume.pdf" download>
          <button className="resume-btn">Download CV</button>
        </a>
      </div>
    </section>
  );
}