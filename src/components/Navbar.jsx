import React, { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";
import moneyplantLogo from "../assets/Images/moneyplantLogo.svg";

const Navbar = () => {
  const { theme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    "Home",
    "About us",
    "Accounts",
    "Market to Trade",
    "Platforms",
    "News and Promos",
    "Blog",
    "Contact us",
  ];

  // Detect scroll for background change
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobile menu animation
  const mobileMenuVariants = {
    hidden: { height: 0, opacity: 0 },
    visible: { height: "auto", opacity: 1, transition: { duration: 0.3 } },
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between z-50 transition-all duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
      style={{
        background: scrolled ? theme.backgroundGradient1 : "transparent",
      }}
    >
      {/* Logo */}
      <div className="flex items-center flex-shrink-0">
        <img
          src={moneyplantLogo}
          alt="MoneyPlant FX Logo"
          className="w-[130px] sm:w-[160px] md:w-[180px] h-auto"
        />
      </div>

      {/* Desktop Links */}

      <ul className="hidden lg:flex flex-1 justify-center font-medium text-sm xl:text-base gap-8">
        {navItems.map((item, i) => (
          <li
            key={i}
            className="cursor-pointer transition-colors duration-300"
            style={{
              color: theme.text,
            }}
          >
            <span
              className="hover:text-[var(--hover-color)]"
              style={{ "--hover-color": theme.primary }}
            >
              {item}
            </span>
          </li>
        ))}
      </ul>

      {/* Mobile Hamburger */}
      <div className="lg:hidden flex items-center ml-auto">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isOpen ? (
            <FaTimes size={26} style={{ color: theme.text }} />
          ) : (
            <FaBars size={26} style={{ color: theme.text }} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}

      <AnimatePresence>
        {isOpen && (
          <motion.ul
            className="lg:hidden absolute top-full left-0 w-full flex flex-col items-center py-6 gap-4 font-medium text-base overflow-hidden"
            style={{ background: theme.backgroundGradient, zIndex: 9999 }}
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={mobileMenuVariants}
          >
            {navItems.map((item, i) => (
              <li
                key={i}
                className="cursor-pointer w-full text-center transition-colors duration-300"
                style={{ color: theme.text }}
                onClick={() => setIsOpen(false)}
              >
                <span
                  className="hover:text-[var(--hover-color)]"
                  style={{ "--hover-color": theme.primary }}
                >
                  {item}
                </span>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
