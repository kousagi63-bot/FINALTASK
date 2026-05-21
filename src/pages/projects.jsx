import ProjectCard from "../components/ProjectCard";
 
export default function Projects() {
  const projects = [
    {
      title: "A software project to manage",
      desc: "Pet food and accessories",
    },
 
    {
      title: "Pet Care Mobile App",
      desc: "Vaccination reminders",
    },
 
    {
      title: "Pet Grooming Booking System",
      desc: "Make payments online",
    },
  ];
 
  return (
    <section className="section">
      <h1>Projects</h1>
 
      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            desc={project.desc}
          />
        ))}
      </div>
    </section>
  );
}
 