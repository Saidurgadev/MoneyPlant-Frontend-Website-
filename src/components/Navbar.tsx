"use client"
import React, { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggler } from "./ui/theme-toggler";
import Image from "next/image";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  const navItems: string[] = [
    "Home", "About us", "Accounts", "Market to Trade",
    "Platforms", "News and Promos", "Blog", "Contact us",
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const mobileMenuVariants = {
    hidden: { height: 0, opacity: 0 },
    visible: { height: "auto", opacity: 1, transition: { duration: 0.3 } },
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between z-50 transition-all duration-300 ${scrolled ? "shadow-md bg-background-gradient-1" : "bg-transparent"
        }`}
    >
      <div className="flex items-center flex-shrink-0">
        <Image
          src="/moneyplantLogo.svg"
          alt="MoneyPlant FX Logo"
          className="w-[130px] sm:w-[160px] md:w-[180px] h-auto"
          width={180}
          height={180}
        />
      </div>
      <div className="hidden lg:flex flex-1 justify-center font-medium text-sm xl:text-base gap-8">
        {navItems.map((item, i) => (
          <span key={i} className="cursor-pointer transition-colors duration-300 text-subtext hover:text-primary">
            {item}
          </span>
        ))}
      </div>

      <div className="lg:hidden flex items-center ml-auto">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isOpen ? (
            <FaTimes size={26} className="text-subtext" />
          ) : (
            <FaBars size={26} className="text-subtext" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lg:hidden absolute top-full left-0 w-full flex flex-col items-center py-6 gap-4 font-medium text-base overflow-hidden bg-color-background z-40"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={mobileMenuVariants}
          >
            {navItems.map((item, i) => (
              <span
              key={i}
              className="cursor-pointer w-full text-center transition-colors duration-300 text-subtext hover:text-primary"
              onClick={() => setIsOpen(false)}
              >
                {item}
              </span>
            ))}
            <ThemeToggler />
          </motion.div>
        )}
      </AnimatePresence>
      <ThemeToggler className="hidden md:flex" />
    </nav>
  );
};

export default Navbar;