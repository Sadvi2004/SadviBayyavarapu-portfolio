import React from "react";
import { Code, PenTool, Layers, Monitor, Cpu, Database } from "lucide-react";

export default function Skills() {
    const skills = [
        { name: "HTML", icon: <Code size={30} />, color: "text-orange-500" },
        { name: "CSS", icon: <PenTool size={30} />, color: "text-blue-500" },
        { name: "JavaScript", icon: <Layers size={30} />, color: "text-yellow-400" },
        { name: "React", icon: <Monitor size={30} />, color: "text-cyan-400" },
        { name: "Node.js", icon: <Cpu size={30} />, color: "text-green-400" },
        { name: "MongoDB", icon: <Database size={30} />, color: "text-emerald-400" },
    ];

    return (
        <section id="skills" className="w-full py-10 border-y border-(--color-accent)/20 mt-20 mb-20">
            <div className="flex gap-8 items-center animate-scroll whitespace-nowrap">
                {[...skills, ...skills].map((s, i) => (
                    <div
                        key={i}
                        className="flex flex-col items-center justify-center gap-2 min-w-[100px] hover:scale-110 transition-transform"
                    >
                        <div className={`text-3xl ${s.color}`}>{s.icon}</div>
                        <p className="text-md text-(--color-text)/70">{s.name}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}