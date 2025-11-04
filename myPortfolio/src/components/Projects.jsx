import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

import codehub from "../pictures/codehub.png";
import cssblt from "../pictures/cssbattle.png";
import mixtube from "../pictures/mixtube.png";
import expenseTracker from "../pictures/exp-tracker.png";
import blog from "../pictures/blog.png";

// Project Data
const projects = [
    {
        id: 1,
        title: "CampusCodeHub",
        desc: "A web app built with React and Node.js that allows students to upload, store, and download projects anytime using college email authentication.",
        tech: ["React", "Node.js", "MongoDB"],
        img: codehub,
        github: "https://github.com/Sadvi2004/CampusCodeHub",
        demo: "https://campus-code-hub.vercel.app/",
    },
    {
        id: 2,
        title: "Frontend-Battle",
        desc: "A CSS learning platform offering fun challenges and a vibrant community to improve front-end design skills interactively.",
        tech: ["React", "Node.js", "MongoDB"],
        img: cssblt,
        github: "https://github.com/Sadvi2004/code-frontend",
        demo: "https://code-frontend-alpha.vercel.app",
    },
    {
        id: 3,
        title: "MixTube",
        desc: "A YouTube clone built with React and YouTube API — ad-free, responsive, and packed with recommended videos.",
        tech: ["React", "YouTube API", "Node.js"],
        img: mixtube,
        github: "https://github.com/Sadvi2004/MixTube",
        demo: "https://mix-tube-beta.vercel.app/",
    },
    {
        id: 4,
        title: "Expense Tracker",
        desc: "A personal finance tracker that helps you log daily expenses, visualize spending, and manage budgets effectively.",
        tech: ["React", "Firebase", "Firestore"],
        img: expenseTracker,
        github: "https://github.com/Sadvi2004/Expense-Tracker",
        demo: "https://expense-tracker-six-virid-14.vercel.app/",
    },
    {
        id: 5,
        title: "Blog Website",
        desc: "A dynamic blogging platform for sharing thoughts, with categories, tags, and interactive community features.",
        tech: ["React", "MongoDB", "Node.js"],
        img: blog,
        github: "https://github.com/Sadvi2004/blogify",
        demo: "https://sadvi-blogify.vercel.app/",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="py-20 px-6 md:px-10 max-w-7xl mx-auto mt-20">
            <div
                className="
                grid 
                gap-10 
                sm:grid-cols-2 
                lg:grid-cols-3 
                justify-items-center
                "
            >
                {projects.map((project) => (
                    <motion.div
                        key={project.id}
                        className="
                            bg-[var(--color-secondary)]/20 
                            rounded-2xl 
                            shadow-md 
                            hover:shadow-[0_0_25px_-5px_var(--color-primary)] 
                            transition-all duration-300 
                            w-full sm:w-[90%] md:w-[360px]
                            flex flex-col
                            hover:scale-[1.02]
                            overflow-hidden
                        "
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                    >
                        {/* Thumbnail */}
                        <div className="w-full h-48 md:h-52 overflow-hidden">
                            <img
                                src={project.img}
                                alt={project.title}
                                className="w-full h-full object-fit"
                            />
                        </div>

                        {/* Info */}
                        <div className="p-6 flex flex-col justify-between grow">
                            <div>
                                <h3 className="text-xl font-semibold mb-2 text-[var(--color-text)]">
                                    {project.title}
                                </h3>
                                <p className="text-sm text-[var(--color-text)]/70 mb-3">
                                    {project.desc}
                                </p>

                                {/* Tech Stack */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {project.tech.map((tech, index) => (
                                        <span
                                            key={index}
                                            className="text-xs bg-[var(--color-primary)]/20 text-[var(--color-primary)] px-3 py-1 rounded-md"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Links */}
                            <div className="flex gap-5 mt-auto">
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-[var(--color-text)]/80 hover:text-[var(--color-primary)] transition text-sm"
                                >
                                    <Github size={20} /> GitHub
                                </a>
                                <a
                                    href={project.demo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-[var(--color-text)]/80 hover:text-[var(--color-primary)] transition text-sm"
                                >
                                    <ExternalLink size={20} /> Demo
                                </a>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
