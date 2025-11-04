import React from "react";
import { motion } from "framer-motion";
import aboutme from "../pictures/main-1.jpg";

export default function About() {
    return (
        <section
            id="about"
            className="py-20 px-6 flex flex-col md:flex-row items-center gap-12 max-w-6xl mx-auto mb-20"
        >
            <motion.img
                src={aboutme}
                alt="About Me"
                className="w-80 h-120 rounded-2xl object-cover shadow-lg"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
            />
            <motion.div
                className="flex-1 space-y-4"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-3xl font-bold mb-7">About Me</h2>
                <p className="text-(--color-text)/70 text-lg">
                    I'm a passionate developer who loves building intuitive, performant, and beautiful web apps. My goal is to bring ideas to life with clean code and thoughtful design. I enjoy exploring AI, open-source projects, and innovative design trends.
                </p>
                <p className="text-(--color-text)/70 text-lg">
                    Driven by curiosity and a commitment to excellence, I constantly stay updated with the latest technologies and frameworks, including React and Python for machine learning applications. I believe that user experience is the core of impactful software, and I strive to create seamless interfaces that delight users.
                </p>
                <p className="text-(--color-text)/70 text-lg">
                    When I'm not coding, I enjoy experimenting with personal tech, customizing devices, and following trends in AI, investing, and design innovation.
                </p>
                <a
                    href="../resume/SadviBayyavarapuResume(1).pdf"
                    download
                    className=" mt-7 inline-block px-6 py-3 bg-(--color-primary) text-white rounded-md hover:bg-(--color-accent) transition"
                >
                    Download Resume
                </a>
            </motion.div>
        </section>
    );
}