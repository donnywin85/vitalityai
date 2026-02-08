"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Dumbbell,
  Apple,
  Brain,
  Sparkles,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/workouts", label: "Workouts", icon: Dumbbell },
  { href: "/nutrition", label: "Nutrition", icon: Apple },
  { href: "/mindfulness", label: "Mindfulness", icon: Brain },
];

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-50 md:hidden glass p-2 rounded-xl"
        aria-label="Toggle navigation"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 z-30 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        className={`fixed top-0 left-0 h-full z-40 bg-surface/80 backdrop-blur-2xl border-r border-white/5
          w-64 lg:w-64 md:w-20
          ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
          transition-transform duration-300 ease-out
        `}
      >
        <div className="flex flex-col h-full p-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 px-3 py-4 mb-8" onClick={() => setMobileOpen(false)}>
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-jade-500 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5 text-white" />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-amber-500 to-jade-500 blur-lg opacity-40" />
            </div>
            <span className="font-display font-bold text-xl md:hidden lg:block gradient-text">
              VitalityAI
            </span>
          </Link>

          {/* Navigation */}
          <nav className="flex-1 space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`relative flex items-center gap-3 px-3 py-3 rounded-xl transition-colors duration-200 group
                    ${isActive ? "text-white" : "text-white/40 hover:text-white/70"}
                  `}
                >
                  {isActive && (
                    <motion.div
                      layoutId="sidebar-active"
                      className="absolute inset-0 bg-white/[0.08] border border-white/10 rounded-xl"
                      style={{
                        boxShadow: "0 0 20px rgba(245, 158, 11, 0.1), inset 0 0 20px rgba(245, 158, 11, 0.05)",
                      }}
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <Icon
                    size={20}
                    className={`relative z-10 flex-shrink-0 ${
                      isActive ? "text-amber-400" : "group-hover:text-amber-400/60"
                    } transition-colors duration-200`}
                  />
                  <span className="relative z-10 font-medium text-sm md:hidden lg:block">
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-full bg-gradient-to-b from-amber-400 to-jade-400"
                      layoutId="sidebar-indicator"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Bottom section */}
          <div className="glass p-3 rounded-xl mt-auto">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-coral-500 to-amber-500 flex items-center justify-center flex-shrink-0 text-sm font-bold text-white">
                A
              </div>
              <div className="md:hidden lg:block">
                <p className="text-sm font-medium text-white/90">Alex Chen</p>
                <p className="text-xs text-white/40">Premium Plan</p>
              </div>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
