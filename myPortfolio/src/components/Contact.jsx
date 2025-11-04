import React, { useRef, useState } from "react";
import { Github, Linkedin, Mail, Loader2 } from "lucide-react";
import { sendEmail } from "../utils/email";

export default function Contact() {
    const form = useRef();
    const [status, setStatus] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formEl = form.current;
        const formData = new FormData(formEl);
        const name = formData.get("user_name");
        const email = formData.get("user_email");
        const message = formData.get("message");

        if (!name || !email || !message) {
            setStatus("Please fill all fields.");
            return;
        }

        setLoading(true);
        setStatus("");

        const success = await sendEmail(formEl);
        setLoading(false);

        setStatus(success ? "Email sent successfully!" : "Failed to send email.");
        if (success) formEl.reset();
        setTimeout(() => setStatus(""), 3000);
    };

    return (
        <section
            id="contact"
            className="py-20 px-6 md:px-10 bg-(--color-secondary)/10 mt-20 mb-20"
        >
            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-start">
                {/* LEFT SIDE — CONTACT INFO */}
                <div className="text-center md:text-left">
                    <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
                    <p className="text-(--color-text)/70 mb-8">
                        Have an idea or project in mind? Let’s collaborate and build
                        something amazing together!
                    </p>

                    <div className="space-y-4">
                        <div className="flex justify-center md:justify-start gap-3 items-center">
                            <Mail size={18} />
                            <a
                                href="mailto:b.sadvi2004@gmail.com"
                                className="text-(--color-primary) hover:underline"
                            >
                                b.sadvi2004@gmail.com
                            </a>
                        </div>
                        <div className="flex justify-center md:justify-start gap-3 items-center">
                            <Github size={18} />
                            <a
                                href="https://github.com/Sadvi2004"
                                className="text-(--color-primary) hover:underline"
                            >
                                GitHub
                            </a>
                        </div>
                        <div className="flex justify-center md:justify-start gap-3 items-center">
                            <Linkedin size={18} />
                            <a
                                href="https://www.linkedin.com/in/sadvi-bayyavarapu-09a3b42b1/"
                                className="text-(--color-primary) hover:underline"
                            >
                                LinkedIn
                            </a>
                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE — CONTACT FORM */}
                <form
                    ref={form}
                    onSubmit={handleSubmit}
                    className="
                        bg-(--color-bg)
                        p-6 
                        rounded-2xl 
                        shadow-md 
                        border border-(--color-accent)/30 
                        space-y-4 
                        w-full
                    "
                >
                    <input
                        name="user_name"
                        placeholder="Name"
                        className="
                            w-full 
                            p-3 
                            rounded-md 
                            border border-(--color-accent)/40 
                            bg-transparent 
                            text-(--color-text)
                            placeholder:text-(--color-text)/60 
                            focus:outline-none 
                            focus:ring-2 
                            focus:ring-(--color-primary)/50 
                            transition
                        "
                    />
                    <input
                        name="user_email"
                        type="email"
                        placeholder="Email"
                        className="
                            w-full 
                            p-3 
                            rounded-md 
                            border border-(--color-accent)/40 
                            bg-transparent 
                            text-(--color-text)
                            placeholder:text-(--color-text)/60 
                            focus:outline-none 
                            focus:ring-2 
                            focus:ring-(--color-primary)/50 
                            transition
                        "
                    />
                    <textarea
                        name="message"
                        rows="4"
                        placeholder="Message"
                        className="
                            w-full 
                            p-3 
                            rounded-md 
                            border border-(--color-accent)/40 
                            bg-transparent 
                            text-(--color-text)
                            placeholder:text-(--color-text)/60 
                            focus:outline-none 
                            focus:ring-2 
                            focus:ring-(--color-primary)/50 
                            transition
                        "
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="
                            w-full 
                            py-3 
                            flex 
                            items-center 
                            justify-center 
                            gap-2
                            bg-(--color-primary)
                            text-white 
                            rounded-md 
                            hover:bg-(--color-accent) 
                            transition
                            disabled:opacity-60
                            disabled:cursor-not-allowed
                        "
                    >
                        {loading ? (
                            <>
                                <Loader2 className="animate-spin" size={18} />
                                Sending...
                            </>
                        ) : (
                            "Send Message"
                        )}
                    </button>

                    {status && (
                        <p
                            className={`text-center mt-2 ${status.includes("successfully")
                                ? "text-green-500"
                                : "text-red-500"
                                }`}
                        >
                            {status}
                        </p>
                    )}
                </form>
            </div>
        </section>
    );
}