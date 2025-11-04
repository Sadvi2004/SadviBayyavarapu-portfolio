import React from "react";
import { motion } from "framer-motion";
import sadvi from "../pictures/sadvi2.jpg";

export default function Hero() {
    return (
        <section
            id="home"
            className="min-h-screen flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-12 px-6 pt-24 max-w-7xl mx-auto"
        >
            {/* ===== Left Side: Text Content ===== */}
            <motion.div
                className="basis-1/4 md:basis-1/2 grow space-y-4"
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                    Hi👋, I’m{" "}
                    <span className="text-(--color-primary)">Sadvi Bayyavarapu</span>
                    <br />
                    Full-Stack WebDeveloper & UI/UX Designer
                </h1>

                <p className="text-(--color-text)/70 max-w-lg mx-auto md:mx-0">
                    I craft digital experiences that combine clean design and efficient code,
                    turning creative ideas into functional & beautiful web solutions.
                </p>

                <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
                    <a
                        href="#projects"
                        className="px-6 py-3 bg-(--color-primary) text-white rounded-lg shadow hover:bg-(--color-accent) transition-all duration-300"
                    >
                        View Projects
                    </a>
                    <a
                        href="#contact"
                        className="px-6 py-3 border border-(--color-primary) text-(--color-primary) rounded-lg hover:bg-(--color-primary) hover:text-white transition-all duration-300"
                    >
                        Contact Me
                    </a>
                </div>
            </motion.div>

            {/* ===== Right Side: Profile Image ===== */}
            <motion.div
                className="flex-1 flex justify-center md:justify-end"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <img
                    src={sadvi}
                    alt="Sadvi portrait"
                    className="w-64 h-64 sm:w-72 sm:h-72 md:w-104 md:h-30rem rounded-xl object-cover shadow-[0_0_30px_-5px_var(--color-primary)] border-4 border-(--color-secondary)/40"
                />
            </motion.div>
        </section>
    );
}
