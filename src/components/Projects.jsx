export default function Projects() {
  const projects = [
    {
      name: "Doctor Dashboard",
      desc: "Appointment system with CRUD features.",
      link: "https://github.com/midhun-lang",
    },
    {
      name: "Lab Technician Module",
      desc: "Lab workflow management UI system.",
      link: "https://github.com/midhun-lang",
    },
    {
      name: "React UI Practice",
      desc: "Small UI components and experiments.",
      link: "https://github.com/midhun-lang",
    },
  ];

  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>

      <div className="grid">
        {projects.map((p, i) => (
          <div className="card" key={i}>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>

            <a href={p.link} target="_blank">
              View Code
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}