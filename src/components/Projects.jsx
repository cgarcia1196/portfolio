import { Briefcase, ExternalLink, Github } from "lucide-react";
import { useState } from "react";

export default function Projects() {
  const [projects] = useState([
    {
      id: 1,
      title: "FindVirtual.me",
      description:
        "An AI Powered SaaS platform for businesses and freelancers. Allows users to create portfolios or company websites using AI or from predefined templates.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind", "Stripe"],
      github: "",
      demo: "https://www.findvirtual.me/",
      image: "/FindVirtual_me.png",
    },
    {
      id: 2,
      title: "Clinic Booking Helper",
      description:
        "Clinic web app that would allow patients to book appointments at their local clinic. Uses AI chatbot to help find suitable doctor.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind"],
      github: "",
      github_frontend: "https://github.com/cgarcia1196/healthcare-clinic-frontend",
      github_backend: "https://github.com/cgarcia1196/healthcare-clinic-backend",
      demo: "https://healthcare-clinic-frontend.vercel.app/",
      image: "/healthcareClinic.png",
    },
    {
      id: 3,
      title: "Donut Nook",
      description:
        "Donut shop webpage where users can take a look at the menu, store information and specials.",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind"],
      github: "",
      demo: "https://frontend-donut-nook.vercel.app/home",
      image: "/DonutNook.png",
    },
    {
      id: 4,
      title: "Movie Search",
      description:
        "Small app that lets users search movies and add them to their favorites",
      technologies: ["React"],
      github: "https://github.com/cgarcia1196/ReactMovieSearch",
      demo: "https://react-movie-search-ochre.vercel.app/",
      image: "/MovieApp.png",
    },
  ]);
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
      <div className="flex items-center gap-3 mb-12">
        <h2 className="text-4xl font-bold">Projects</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-slate-800/50 rounded-lg overflow-hidden border border-slate-700 hover:border-blue-500 transition-all hover:shadow-lg hover:shadow-blue-500/20"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
              <p className="text-slate-300 mb-4">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                  >
                    <Github className="w-5 h-5" />
                    Code
                  </a>
                )}
                {project.github_frontend && (
                  <a
                    href={project.github_frontend}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                  >
                    <Github className="w-5 h-5" />
                    Front End
                  </a>
                )}
                {project.github_backend && (
                  <a
                    href={project.github_backend}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                  >
                    <Github className="w-5 h-5" />
                    Back End
                  </a>
                )}
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                  Live Website
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
