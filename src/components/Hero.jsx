export default function Hero() {
  return (
    <section className="hero" id="home">
      <h1>Hi, I'm Midhun 👋</h1>

      <p>
        Full Stack Developer building real-world applications using React,
        Node.js and modern web technologies.
      </p>

      <div className="buttons">
        <button>View Projects</button>
        <button className="secondary">Contact Me</button>

        <a href="/resume.pdf" download>
          <button className="resume-btn">Download Resume</button>
        </a>
      </div>
    </section>
  );
}