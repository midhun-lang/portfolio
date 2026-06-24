export default function About() {
  return (
    <section className="about" id="about">
      <h2>About Me</h2>

      <p>
        I’m a Full Stack Developer who builds clean, scalable and practical web
        applications. I work with React for frontend and Node.js for backend.
      </p>

      <div className="skills">
        <div>
          <h3>Frontend</h3>
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
        </div>

        <div>
          <h3>Backend</h3>
          <span>Node.js</span>
          <span>Express</span>
          <span>REST APIs</span>
        </div>

        <div>
          <h3>Tools</h3>
          <span>Git</span>
          <span>GitHub</span>
        </div>
      </div>
    </section>
  );
}