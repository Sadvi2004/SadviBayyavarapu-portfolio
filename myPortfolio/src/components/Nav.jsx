import { useState, useEffect } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import logo from "../pictures/icon.png";

export default function Nav({ theme, setTheme }) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const closeMenu = () => {
            if (window.innerWidth >= 768) setOpen(false);
        };
        window.addEventListener("resize", closeMenu);
        return () => window.removeEventListener("resize", closeMenu);
    }, []);

    const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

    return (
        <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-[color:var(--color-bg)]/80 border-b border-[color:var(--color-accent)]/40 transition-all duration-300">
            <nav className="max-w-7xl mx-auto flex items-center justify-between h-16 px-6">
                {/* === Logo === */}
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[color:var(--color-primary)] to-[color:var(--color-accent)] flex items-center justify-center shadow">
                        <img
                            src={logo}
                            alt="Logo"
                            className="w-8 h-8 rounded-full object-cover"
                        />
                    </div>
                    <a
                        href="#home"
                        className="font-semibold text-lg text-[color:var(--color-primary)]"
                    >
                        SadviBayyavarapu
                    </a>
                </div>

                {/* === Desktop Menu === */}
                <div className="hidden md:flex items-center gap-8">
                    {["Home", "About", "Projects", "Contact"].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-[color:var(--color-text)]/80 hover:text-[color:var(--color-primary)] transition"
                        >
                            {item}
                        </a>
                    ))}

                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-md border border-[color:var(--color-secondary)]/40 hover:bg-[color:var(--color-secondary)]/20 transition"
                    >
                        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                </div>

                {/* === Mobile Menu Buttons === */}
                <div className="md:hidden flex items-center gap-2">
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-md border border-[color:var(--color-secondary)]/40 hover:bg-[color:var(--color-secondary)]/20 transition"
                    >
                        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                    <button
                        onClick={() => setOpen(!open)}
                        className="p-2 rounded-md border border-[color:var(--color-secondary)]/40 hover:bg-[color:var(--color-secondary)]/20 transition"
                    >
                        {open ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </nav>

            {/* === Mobile Menu Dropdown === */}
            <div
                className={`md:hidden bg-[color:var(--color-bg)]/95 border-t border-[color:var(--color-secondary)]/30 transition-all duration-300 overflow-hidden ${open ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="flex flex-col items-center py-4 space-y-3">
                    {["Home", "About", "Projects", "Contact"].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            onClick={() => setOpen(false)}
                            className="block text-[color:var(--color-text)]/80 hover:text-[color:var(--color-primary)] transition"
                        >
                            {item}
                        </a>
                    ))}
                </div>
            </div>
        </header>
    );
}