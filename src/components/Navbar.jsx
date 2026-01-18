import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import '../Navbar.css'; // We will create this

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const links = ['Home', 'Skills', 'Work', 'Contact'];

    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Logo */}
                <div className="logo font-display text-gradient">
                    <span className="n-logo">N</span>IDHISHA
                </div>

                {/* Desktop Links */}
                <div className="nav-links desktop">
                    {links.map((link) => (
                        <a key={link} href={`#${link.toLowerCase()}`} className="nav-link">
                            {link}
                            <span className="link-underline" />
                        </a>
                    ))}
                </div>

                {/* Mobile Toggle */}
                <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X color="white" /> : <Menu color="white" />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="mobile-menu"
                    >
                        {links.map((link) => (
                            <a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                onClick={() => setIsOpen(false)}
                                className="mobile-link font-display"
                            >
                                {link}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
