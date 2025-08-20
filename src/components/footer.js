import React from "react";

function Footer() {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="app-footer">
            <span>© {currentYear} ToDo App</span>
            <span className="dot">•</span>
            <span>Stay organized, one task at a time</span>
            <span className="dot">•</span>
            <span>Powered by Oyoo</span>
        </footer>
    );
}

export default Footer;


