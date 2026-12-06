import { Github, ExternalLink } from "lucide-react";
import youtubeHomepage from "../assets/youtube-homepage.png";
import fluke from "../assets/fluke.jpg";
import lld from "../assets/lld-platform.png";

const projects = [
  {
    title: "MeetUp",
    description:
      "MeetUp is a full-stack video meeting application for creating meetings, joining with a meeting code, collaborating by chat, and reviewing past sessions.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "WebRTC", "Socket.IO", "Clerk", "Tailwind CSS"],
    image:
      "https://res.cloudinary.com/kikozips/image/upload/v1796580237/image_2026-12-06_233352229.png",
    githubUrl: "https://github.com/Rohan-218/MeetUp.git",
    liveUrl: "https://meet-up-one-snowy.vercel.app",
  },
  {
    title: "Fluke E-Commmerce",
    description:"A full-stack e-commerce web application built with React, Node.js, Express, MongoDB, and Tailwind CSS, featuring product listings, authentication, shopping cart, order management, and a dedicated admin dashboard.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    image: fluke,
    githubUrl: "https://github.com/Rohan-218/Fluke-Clothings",
    liveUrl: "https://fluke-clothing.vercel.app/",
    adminUrl: "https://fluke-admin.vercel.app/",
  },
  {
    title: "Bank Transaction System",
    description:
      "A backend service for a ledger-based banking system built with Express, MongoDB, and JWT authentication.",
    stack: ["Node.js", "Express", "MongoDB"],
    image:
      "https://plus.unsplash.com/premium_photo-1682511146140-d1f3687dec9f?q=80&w=1084&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    githubUrl: "https://github.com/Rohan-218/Bank_Transaction_System.git",
    liveUrl: "#",
  },
  {
    title: "LLD Practice Platform",
    description:
      "A full-stack low-level design (LLD) practice platform that lets users browse system design problems, submit designs, and receive evaluation feedback.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    image: lld,
    githubUrl: "https://github.com/Rohan-218/LLD-Practice-Platform",
    liveUrl: "#",
  },
  {
    title: "Collaborative Editor",
    description:
      "A full-stack collaborative editing web application designed to facilitate real-time document collaboration.",
    stack: ["React", "Node.js", "Express", "Socket.IO", "Docker"],
    image:
      "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?q=80&w=800&auto=format&fit=crop",
    githubUrl: "https://github.com/Rohan-218/Collaborative-Editor",
    liveUrl: "#",
  },
  {
    title: "Youtube Homepage Clone",
    description:
      "A responsive clone of the YouTube homepage with a modern design and smooth animations.",
    stack: ["Javascript", "HTML", "CSS"],
    image: youtubeHomepage,
    githubUrl: "https://github.com/Rohan-218/Youtube-Homepage-Clone.git",
    liveUrl: "https://rohan-218.github.io/Youtube-Homepage-Clone",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="w-full bg-background py-24 min-h-[100vh] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-5xl font-serif font-bold bg-gradient-to-r from-accent via-accent/80 to-accent/60 bg-clip-text text-transparent text-center">
          Projects
        </h2>
        <div className="h-1 w-24 bg-accent rounded-full mx-auto mt-6 mb-12" />
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-[#1a1c22] rounded-2xl overflow-hidden shadow-md border border-[#23242a] flex flex-col transition-all duration-300 group hover:shadow-2xl hover:scale-[1.04] hover:border-accent/60 hover:-translate-y-2"
            >
              <div className="w-full h-48 bg-[#23242a] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col flex-1 p-6">
                <h3 className="text-xl font-semibold mb-2 text-white tracking-tight">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm min-h-[56px]">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-[#24262e] text-xs text-accent-foreground px-3 py-1.5 rounded-full font-medium border border-[#23242a] tracking-wide"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-medium shadow hover:bg-primary/80 transition-colors text-sm focus:outline-none"
                  >
                    <Github className="h-4 w-4" />
                    View Code
                  </a>

                  {project.liveUrl !== "#" && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-primary text-primary px-4 py-2 rounded-lg font-medium hover:bg-primary hover:text-white transition-colors text-sm focus:outline-none"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Website
                    </a>
                  )}

                  {project.adminUrl && (
                    <a
                      href={project.adminUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-primary text-primary px-4 py-2 rounded-lg font-medium hover:bg-primary hover:text-white transition-colors text-sm focus:outline-none"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Admin Panel
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
