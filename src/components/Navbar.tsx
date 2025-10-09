"use client";
import React, { useState, useEffect } from "react";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeToggler } from "./ui/theme-toggler";
import Image from "next/image";
import Link from "next/link";

interface SubMenuItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href?: string;
  submenu?: SubMenuItem[];
}

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(
    null
  );

  const navItems: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "About us", href: "/about-us" },
    {
      label: "Accounts",
      submenu: [
        { label: "Account Type", href: "/accounts/account-types" },
        { label: "Deposit Option", href: "/accounts/deposit-options" },
        { label: "Withdrawl Option", href: "/accounts/withdrawl-options" },
      ],
    },
    {
      label: "Market to Trade",
      submenu: [
        { label: "Forex", href: "/market-to-trade/forex" },
        { label: "Precious Metals", href: "/market-to-trade/precius-metals" },
        { label: "Energy", href: "/market-to-trade/energy" },
        { label: "Indices", href: "/market-to-trade/indices" },
        { label: "Shares", href: "/market-to-trade/shares" },
        
      ],
    },
    {
      label: "Platforms",
      submenu: [
        { label: "MetaTrader 5", href: "/platform/mt5" },
        { label: "Copy Trading", href: "/platform/copy-trading" },
        { label: "Mobile Trading", href: "/platform/mobile-trading" },
      ],
    },
    { label: "News and Promos", href: "/news" },
    { label: "Blog", href: "/blog" },
    { label: "Contact us", href: "/contact-us" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleMobileItemClick = (
    label: string,
    hasSubmenu: boolean,
    href?: string
  ) => {
    if (hasSubmenu) {
      // Toggle submenu expansion
      setExpandedMobileItem(expandedMobileItem === label ? null : label);
    } else {
      // Navigate to href and close menu
      if (href) {
        setIsOpen(false);
        setExpandedMobileItem(null);
      }
    }
  };

  const mobileMenuVariants = {
    hidden: { height: 0, opacity: 0 },
    visible: { height: "auto", opacity: 1, transition: { duration: 0.3 } },
  };

  const dropdownVariants = {
    hidden: { opacity: 0, y: -10, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      y: -10,
      scale: 0.95,
      transition: { duration: 0.15 },
    },
  };

  const mobileSubmenuVariants = {
    hidden: { height: 0, opacity: 0 },
    visible: {
      height: "auto",
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut",
      },
    },
    exit: {
      height: 0,
      opacity: 0,
      transition: {
        duration: 0.2,
        ease: "easeIn",
      },
    },
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between z-50 transition-all duration-300 ${
        scrolled ? "shadow-md bg-background-gradient-1" : "bg-transparent"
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

      {/* Desktop Menu */}
      <div className="hidden lg:flex flex-1 justify-center font-medium text-sm xl:text-base gap-8">
        {navItems.map((item, i) => (
          <div
            key={i}
            className="relative"
            onMouseEnter={() => item.submenu && setHoveredItem(item.label)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <Link
              href={item.href || "#"}
              className="cursor-pointer transition-colors duration-300 text-subtext hover:text-primary flex items-center gap-1"
            >
              {item.label}
              {item.submenu && (
                <FaChevronDown
                  size={12}
                  className={`transition-transform duration-200 ${
                    hoveredItem === item.label ? "rotate-180" : ""
                  }`}
                />
              )}
            </Link>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {item.submenu && hoveredItem === item.label && (
                <motion.div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 min-w-[200px] bg-white dark:bg-neutral-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg overflow-hidden z-50"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={dropdownVariants as any}
                >
                  <div className="py-2">
                    {item.submenu.map((subItem, index) => (
                      <Link
                        key={index}
                        href={subItem.href}
                        className="block px-4 py-2.5 text-sm text-black dark:text-black hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary transition-colors duration-200"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Mobile Menu Toggle */}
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

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lg:hidden absolute top-full left-0 w-full flex flex-col items-center py-6 gap-4 font-medium text-base overflow-hidden bg-white z-40 shadow-lg"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={mobileMenuVariants}
          >
            {navItems.map((item, i) => (
              <div key={i} className="w-full px-6">
                <div
                  className="cursor-pointer w-full text-center flex items-center justify-center gap-2 transition-colors duration-300 text-black hover:text-primary"
                  onClick={() =>
                    handleMobileItemClick(item.label, !!item.submenu, item.href)
                  }
                >
                  <span>{item.label}</span>
                  {item.submenu && (
                    <FaChevronDown
                      size={14}
                      className={`transition-transform duration-300 ${
                        expandedMobileItem === item.label ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </div>

                {/* Mobile Submenu with Animation */}
                <AnimatePresence>
                  {item.submenu && expandedMobileItem === item.label && (
                    <motion.div
                      className="overflow-hidden bg-white dark:bg-neutral-900 rounded-md"
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                      variants={mobileSubmenuVariants as any}
                    >
                      <div className="mt-3 space-y-2">
                        {item.submenu.map((subItem, subIndex) => (
                          <Link
                            key={subIndex}
                            href={subItem.href}
                            className="block text-sm text-black hover:text-primary transition-colors duration-200 text-center py-2"
                            onClick={() => {
                              setIsOpen(false);
                              setExpandedMobileItem(null);
                            }}
                          >
                            {subItem.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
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
