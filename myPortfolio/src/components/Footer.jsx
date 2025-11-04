import React from "react";

export default function Footer() {
    return (
        <footer className="border-t border-(--color-accent)/40 py-6 text-center text-sm text-(--color-text)/60 mt-20 mb-10 font-bold">
            © {new Date().getFullYear()} Sadvi Portfolio — All Rights Reserved
        </footer>
    );
}