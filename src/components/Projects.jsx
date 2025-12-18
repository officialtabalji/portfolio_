import { motion } from "framer-motion";
import { projects } from "../constants";
import { ExternalLink, Github } from "lucide-react";

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{
                y: -15,
                rotateX: 5,
                scale: 1.02,
                transition: { type: "spring", stiffness: 300 }
            }}
            className="glass-card rounded-2xl overflow-hidden relative group"
        >
            {/* Image Placeholder with Gradient Overlay */}
            <div className="h-48 bg-gray-800 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-deep-black to-transparent z-10" />
                <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
                {/* Project Image */}
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
            </div>

            <div className="p-6 relative z-20">
                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-2">
                    {project.title}
                </h3>
                <p className="text-gray-400 mb-4 line-clamp-3">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, i) => (
                        <span key={i} className="text-xs font-semibold px-3 py-1 rounded-full bg-electric-blue/10 text-electric-blue border border-electric-blue/20">
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="flex justify-between items-center">
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white hover:text-neon-mint transition-colors font-medium">
                        View Project <ExternalLink size={16} />
                    </a>
                    <a href={project.github || "#"} target="_blank" rel="noopener noreferrer" className="p-2 text-gray-400 hover:text-white transition-colors">
                        <Github size={20} />
                    </a>
                </div>
            </div>

            {/* Hover Glow Border */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-electric-blue/50 rounded-2xl transition-colors pointer-events-none" />
        </motion.div>
    );
};

export default function Projects() {
    return (
        <section id="projects" className="min-h-screen py-20 px-8 flex flex-col items-center relative">
            <div className="max-w-7xl w-full">
                <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">
                    <span className="text-tech-purple">04.</span> Featured Works
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}
