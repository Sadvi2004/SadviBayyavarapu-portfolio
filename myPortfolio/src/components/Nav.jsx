import { useState, useEffect } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";
import logo from "../pictures/icon.png";

export default function Nav({ theme, setTheme }) {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const closeMenu = () => setOpen(false);
        window.addEventListener("resize", closeMenu);
        return () => window.removeEventListener("resize", closeMenu);
    }, []);

    const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

    return (
        <header className="fixed top-0 w-full z-50 backdrop-blur-md bg-(--color-bg)/80 border-b border-(--color-accent)/40">
            <nav className="max-w-7xl mx-auto flex items-center justify-between h-16 px-6">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-linear-to-br from-(--color-primary) to-(--color-accent) flex items-center justify-center text-white font-bold shadow">
                        <img src={logo} alt="" srcset="" />
                    </div>
                    <a href="#home" className="font-semibold text-lg text-(--color-primary)">
                        SadviBayyavarapu
                    </a>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {["Home", "About", "Projects", "Contact"].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-(--color-text)/80 hover:text-[--color-pr(mary) transition"
                        >
                            {item}
                        </a>
                    ))}
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-md border border-(--color-secondary)/40 hover:bg-(--color-secondary)/30 transition"
                    >
                        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <div className="md:hidden flex items-center gap-2">
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-md border border-(--color-secondary)/40 hover:bg-(--color-secondary)/30 transition"
                    >
                        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                    <button
                        onClick={() => setOpen(!open)}
                        className="p-2 rounded-md border border-(--color-secondary)/40 hover:bg-(--color-secondary)/30 transition"
                    >
                        {open ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </nav>

            {open && (
                <div className="md:hidden bg-(--color-bg)/95 border-t border-(--color-secondary)/30 p-4">
                    {["Home", "About", "Projects", "Contact"].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            onClick={() => setOpen(false)}
                            className="block py-2 text-(--color-text)/80 hover:text-(--color-primary)"
                        >
                            {item}
                        </a>
                    ))}
                </div>
            )}
        </header>
    );
}