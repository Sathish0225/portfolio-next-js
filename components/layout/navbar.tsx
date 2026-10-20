"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeSwitch } from "@/components/theme-switch";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { CommandPalette } from "@/components/command-palette";
import { ThreeDCard } from "@/components/3d-card";

interface NavItem {
  title: string;
  href: string;
}

const navItems: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Experience", href: "/experience" },
  { title: "Projects", href: "/projects" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact" },
];

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("/");
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { resolvedTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Determine scroll direction and toggle navbar visibility
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false); // Hide when scrolling down
      } else {
        setIsVisible(true); // Show when scrolling up or at top
      }

      // Update scroll state for shadows and backdrop
      setIsScrolled(currentScrollY > 20);

      // Update last scroll position
      setLastScrollY(currentScrollY);
    };

    // Set initial state
    handleScroll();

    // Add scroll event listener
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  // Update active section based on URL
  useEffect(() => {
    const pathname = window.location.pathname;
    setActiveSection(pathname);
  }, []);

  // Navbar container variants for animations
  const navbarVariants: Variants = {
    hidden: {
      y: -100,
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
        mass: 0.5,
        duration: 0.1,
      },
    },
    exit: {
      y: -100,
      opacity: 0,
      transition: {
        duration: 0.1,
        ease: "easeInOut",
      },
    },
  };

  // Navbar link item variants for animations
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: -10 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.05 * i,
        duration: 0.5,
        ease: "easeOut",
      },
    }),
  };

  // Adjust the backdrop blur and color based on theme
  const isScrolledBgClass =
    "bg-background/75 backdrop-blur-xl border border-border shadow-lg shadow-black/5";

  const notScrolledBgClass =
    "bg-background/40 backdrop-blur-md border border-border/60";

  if (!mounted) return null;

  return (
    <>
      {/* Hidden command palette for keyboard shortcuts */}
      <div className="sr-only">
        <CommandPalette />
      </div>

      <AnimatePresence mode="wait">
        {isVisible && (
          <motion.header
            variants={navbarVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              "fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl z-50 transition-all duration-300 rounded-full py-2 pl-5 pr-2",
              isScrolled ? isScrolledBgClass : notScrolledBgClass,
            )}
          >
            <ThreeDCard className="w-full">
              <div className="flex items-center justify-between">
                {/* Logo with fixed width */}
                <div className="w-[160px]">
                  <Link href="/" className="flex items-center">
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Image
                        src={
                          resolvedTheme === "dark"
                            ? "/images/sk_white.png"
                            : "/images/sk_black.png"
                        }
                        alt="Sathishkumar Ranganathan"
                        width={40}
                        height={40}
                        className="object-contain"
                        priority
                      />
                    </motion.div>
                  </Link>
                </div>

                {/* Desktop Navigation - Centered */}
                <div className="hidden md:flex justify-center flex-1">
                  <nav className="flex items-center gap-1">
                    {navItems.map((item, i) => (
                      <motion.div
                        key={item.href}
                        custom={i}
                        variants={itemVariants}
                        initial="hidden"
                        animate="visible"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Link
                          href={item.href}
                          className={cn(
                            "px-4 py-2 rounded-full text-sm font-medium transition-colors hover:text-foreground",
                            activeSection === item.href
                              ? "bg-accent text-accent-foreground"
                              : "text-muted-foreground",
                          )}
                          onClick={() => setActiveSection(item.href)}
                        >
                          {item.title}
                        </Link>
                      </motion.div>
                    ))}
                  </nav>
                </div>

                <div className="flex gap-1">
                  {/* Theme toggle - Right aligned with fixed width */}
                  <div className="w-[160px] flex items-center justify-end gap-2">
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        delay: 0.8,
                        type: "spring",
                        stiffness: 200,
                      }}
                    >
                      <ThemeSwitch />
                    </motion.div>
                    <Button
                      asChild
                      size="sm"
                      className="hidden rounded-full md:inline-flex"
                    >
                      <Link href="/contact">Let&apos;s talk</Link>
                    </Button>
                  </div>

                  {/* Mobile Navigation */}
                  <Sheet>
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5, type: "spring" }}
                      className="md:hidden ml-4"
                    >
                      <SheetTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="rounded-full bg-muted/50"
                        >
                          <Menu className="h-6 w-6" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </SheetTrigger>
                    </motion.div>
                    <SheetContent side="right" className="p-0">
                      <SheetTitle className="p-4 text-lg font-semibold"></SheetTitle>
                      <div className="flex flex-col h-full">
                        <div className="p-6 flex justify-between items-center">
                          <Link href="/" className="flex items-center">
                            <motion.div
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.5 }}
                            >
                              <Image
                                src={
                                  resolvedTheme === "dark"
                                    ? "/images/sk_white.png"
                                    : "/images/sk_black.png"
                                }
                                alt="Sathishkumar Ranganathan"
                                width={40}
                                height={40}
                                className="object-contain"
                                priority
                              />
                            </motion.div>
                          </Link>
                          <ThemeSwitch />
                        </div>
                        <div className="flex-1 px-6 py-8">
                          <ul className="flex flex-col gap-1">
                            {navItems.map((item, i) => (
                              <motion.li
                                key={item.href}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 * i, duration: 0.3 }}
                              >
                                <Link
                                  href={item.href}
                                  className={cn(
                                    "block py-3 px-4 text-lg font-medium rounded-md transition-colors",
                                    activeSection === item.href
                                      ? "bg-accent text-accent-foreground"
                                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                                  )}
                                  onClick={() => setActiveSection(item.href)}
                                >
                                  {item.title}
                                </Link>
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </SheetContent>
                  </Sheet>
                </div>
              </div>
            </ThreeDCard>
          </motion.header>
        )}
      </AnimatePresence>
    </>
  );
}
