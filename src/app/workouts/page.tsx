"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dumbbell,
  Timer,
  Flame,
  Zap,
  Check,
  Clock,
  Activity,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ProgressRing } from "@/components/ui/ProgressRing";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

type DayStatus = "completed" | "current" | "upcoming";

interface DayPlan {
  day: string;
  shortDay: string;
  workout: string;
  duration: number;
  status: DayStatus;
}

const weekPlan: DayPlan[] = [
  { day: "Monday", shortDay: "Mon", workout: "Chest & Triceps", duration: 45, status: "completed" },
  { day: "Tuesday", shortDay: "Tue", workout: "Back & Biceps", duration: 50, status: "completed" },
  { day: "Wednesday", shortDay: "Wed", workout: "Legs & Core", duration: 55, status: "current" },
  { day: "Thursday", shortDay: "Thu", workout: "Shoulders & Arms", duration: 40, status: "upcoming" },
  { day: "Friday", shortDay: "Fri", workout: "Full Body HIIT", duration: 35, status: "upcoming" },
];

type WorkoutCategory = "Strength" | "Cardio" | "HIIT" | "Yoga" | "Recovery";

interface WorkoutCard {
  id: number;
  name: string;
  category: WorkoutCategory;
  duration: number;
  calories: number;
  difficulty: number;
}

const workouts: WorkoutCard[] = [
  { id: 1, name: "Power Chest Press", category: "Strength", duration: 45, calories: 320, difficulty: 4 },
  { id: 2, name: "HIIT Inferno", category: "HIIT", duration: 30, calories: 450, difficulty: 5 },
  { id: 3, name: "Morning Flow", category: "Yoga", duration: 40, calories: 180, difficulty: 2 },
  { id: 4, name: "5K Tempo Run", category: "Cardio", duration: 35, calories: 380, difficulty: 3 },
  { id: 5, name: "Core Destroyer", category: "Strength", duration: 25, calories: 220, difficulty: 4 },
  { id: 6, name: "Recovery Stretch", category: "Recovery", duration: 20, calories: 80, difficulty: 1 },
  { id: 7, name: "Tabata Blast", category: "HIIT", duration: 20, calories: 350, difficulty: 5 },
  { id: 8, name: "Hill Sprints", category: "Cardio", duration: 30, calories: 420, difficulty: 4 },
];

type FilterOption = "All" | WorkoutCategory;

const filterOptions: FilterOption[] = [
  "All",
  "Strength",
  "Cardio",
  "HIIT",
  "Yoga",
  "Recovery",
];

const categoryBadgeStyles: Record<WorkoutCategory, string> = {
  Strength: "bg-gradient-to-r from-amber-500/20 to-amber-600/20 text-amber-400",
  Cardio: "bg-gradient-to-r from-coral-500/20 to-coral-600/20 text-coral-400",
  HIIT: "bg-gradient-to-r from-red-500/20 to-red-600/20 text-red-400",
  Yoga: "bg-gradient-to-r from-jade-500/20 to-jade-600/20 text-jade-400",
  Recovery: "bg-gradient-to-r from-teal-500/20 to-teal-600/20 text-teal-400",
};

const categoryGlowColors: Record<WorkoutCategory, string> = {
  Strength: "bg-gradient-to-r from-amber-400 to-amber-500",
  Cardio: "bg-gradient-to-r from-coral-400 to-coral-500",
  HIIT: "bg-gradient-to-r from-red-400 to-red-500",
  Yoga: "bg-gradient-to-r from-jade-400 to-jade-500",
  Recovery: "bg-gradient-to-r from-teal-400 to-teal-500",
};

/* ------------------------------------------------------------------ */
/*  Helper sub-components                                              */
/* ------------------------------------------------------------------ */

function DifficultyDots({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`Difficulty ${level} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`block h-1.5 w-1.5 rounded-full transition-colors ${
            i < level ? "bg-amber-400" : "bg-white/15"
          }`}
        />
      ))}
    </div>
  );
}

function FloatingIcon({
  icon: Icon,
  className,
  delay,
}: {
  icon: typeof Dumbbell;
  className: string;
  delay: number;
}) {
  return (
    <motion.div
      className={`absolute pointer-events-none ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.06 }}
      transition={{ delay, duration: 1 }}
    >
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
      >
        <Icon className="w-16 h-16 text-white" />
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function WorkoutsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");

  const filteredWorkouts =
    activeFilter === "All"
      ? workouts
      : workouts.filter((w) => w.category === activeFilter);

  return (
    <main className="min-h-screen bg-background font-body text-foreground">
      {/* ============================================================ */}
      {/*  1. HERO SECTION                                             */}
      {/* ============================================================ */}
      <section className="animated-mesh relative isolate overflow-hidden px-4 pb-12 pt-20 sm:px-6 lg:px-8">
        {/* Floating exercise icons */}
        <FloatingIcon icon={Dumbbell} className="top-16 left-[10%]" delay={0} />
        <FloatingIcon icon={Timer} className="top-28 right-[12%]" delay={0.5} />
        <FloatingIcon icon={Flame} className="bottom-12 left-[25%]" delay={1} />
        <FloatingIcon icon={Zap} className="bottom-20 right-[20%]" delay={1.5} />

        <div className="relative z-10 mx-auto max-w-5xl text-center">
          <motion.h1
            className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl gradient-text mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Your AI Training Plan
          </motion.h1>

          <motion.p
            className="font-body text-base text-white/50 sm:text-lg"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            Week 4, Day 3 &bull; Personalized for your goals
          </motion.p>

          {/* Week progress dots */}
          <motion.div
            className="mt-8 flex items-center justify-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {weekPlan.map((d) => (
              <div key={d.day} className="flex flex-col items-center gap-1.5">
                <div
                  className={`h-3.5 w-3.5 rounded-full transition-all ${
                    d.status === "completed"
                      ? "bg-jade-400"
                      : d.status === "current"
                        ? "bg-amber-400 animate-pulse-glow"
                        : "bg-white/15"
                  }`}
                  style={
                    d.status === "current"
                      ? { boxShadow: "0 0 18px rgba(245,158,11,0.6)" }
                      : undefined
                  }
                />
                <span className="text-[10px] font-body uppercase tracking-wider text-white/40">
                  {d.shortDay}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ============================================================ */}
        {/*  2. TRAINING PLAN TIMELINE                                   */}
        {/* ============================================================ */}
        <section className="relative mt-4 mb-16">
          <motion.h2
            className="font-display text-xl font-semibold text-white/90 mb-8"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            This Week
          </motion.h2>

          {/* Connecting line */}
          <div className="absolute top-[calc(2rem+68px)] left-0 right-0 hidden sm:block">
            <div className="mx-auto max-w-5xl">
              <div className="h-[2px] w-full bg-gradient-to-r from-jade-400/30 via-amber-400/30 to-white/5 rounded-full" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 md:gap-4">
            {weekPlan.map((day, i) => {
              const isCompleted = day.status === "completed";
              const isCurrent = day.status === "current";
              const isUpcoming = day.status === "upcoming";

              return (
                <motion.div
                  key={day.day}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.08 }}
                  className={`relative rounded-2xl border p-4 backdrop-blur-xl transition-all ${
                    isCurrent
                      ? "border-amber-500/40 bg-amber-500/5 animate-pulse-glow"
                      : isCompleted
                        ? "border-jade-500/20 bg-jade-500/5"
                        : "border-white/5 bg-white/[0.03]"
                  } ${isUpcoming ? "opacity-50" : ""}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`font-display text-xs font-semibold uppercase tracking-wider ${
                        isCurrent
                          ? "text-amber-400"
                          : isCompleted
                            ? "text-jade-400"
                            : "text-white/30"
                      }`}
                    >
                      {day.shortDay}
                    </span>
                    {isCompleted && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-jade-500/20">
                        <Check className="h-3 w-3 text-jade-400" />
                      </span>
                    )}
                    {isCurrent && (
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-60" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
                      </span>
                    )}
                  </div>
                  <p className="font-display text-sm font-medium text-white/80 leading-tight mb-1.5">
                    {day.workout}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-white/35">
                    <Clock className="h-3 w-3" />
                    <span>{day.duration} min</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ============================================================ */}
        {/*  3. FILTER BAR                                               */}
        {/* ============================================================ */}
        <section className="mb-8">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter workouts by category"
          >
            {filterOptions.map((opt) => {
              const isActive = activeFilter === opt;
              return (
                <motion.button
                  key={opt}
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Filter by ${opt}`}
                  onClick={() => setActiveFilter(opt)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-body font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500/50 ${
                    isActive
                      ? "text-amber-400"
                      : "text-white/50 hover:text-white/70"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="filter-pill"
                      className="absolute inset-0 rounded-full bg-amber-500/20 border border-amber-500/20"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{opt}</span>
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* ============================================================ */}
        {/*  4. WORKOUT CARDS GRID                                       */}
        {/* ============================================================ */}
        <section className="mb-20">
          <motion.div layout className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {filteredWorkouts.map((w, i) => (
                <motion.div
                  key={w.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -10 }}
                  transition={{
                    duration: 0.35,
                    delay: i * 0.06,
                    layout: { type: "spring", stiffness: 350, damping: 30 },
                  }}
                >
                  <GlassCard
                    delay={0.1 + i * 0.06}
                    hover={false}
                    className="group relative cursor-pointer"
                  >
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex flex-col gap-3"
                    >
                      {/* Category badge */}
                      <span
                        className={`inline-flex w-fit rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${categoryBadgeStyles[w.category]}`}
                      >
                        {w.category}
                      </span>

                      {/* Name */}
                      <h3 className="font-display text-base font-semibold text-white/90 leading-tight">
                        {w.name}
                      </h3>

                      {/* Duration + Calories */}
                      <div className="flex items-center gap-3 text-xs text-white/45">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {w.duration} min
                        </span>
                        <span className="flex items-center gap-1">
                          <Flame className="h-3.5 w-3.5" />
                          {w.calories} cal
                        </span>
                      </div>

                      {/* Difficulty dots */}
                      <DifficultyDots level={w.difficulty} />
                    </motion.div>

                    {/* Bottom hover glow line */}
                    <div
                      className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-b-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${categoryGlowColors[w.category]}`}
                      style={{
                        boxShadow:
                          w.category === "Strength"
                            ? "0 0 12px rgba(251,191,36,0.4)"
                            : w.category === "Cardio"
                              ? "0 0 12px rgba(249,115,22,0.4)"
                              : w.category === "HIIT"
                                ? "0 0 12px rgba(239,68,68,0.4)"
                                : w.category === "Yoga"
                                  ? "0 0 12px rgba(52,211,153,0.4)"
                                  : "0 0 12px rgba(45,212,191,0.4)",
                      }}
                    />
                  </GlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* ============================================================ */}
        {/*  5. MONTHLY PROGRESS SECTION                                 */}
        {/* ============================================================ */}
        <section className="mb-20">
          <motion.h2
            className="font-display text-xl font-semibold text-white/90 mb-6"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            Monthly Progress
          </motion.h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {/* Workouts Completed */}
            <GlassCard delay={0.65}>
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-body uppercase tracking-wider text-white/40">
                    Workouts Completed
                  </span>
                  <div className="flex items-baseline gap-1">
                    <AnimatedCounter
                      target={18}
                      className="font-display text-3xl font-bold text-white/90"
                    />
                    <span className="text-sm text-white/30 font-body">/20 goal</span>
                  </div>
                </div>
                <ProgressRing
                  progress={90}
                  size={72}
                  strokeWidth={6}
                  gradientFrom="#f59e0b"
                  gradientTo="#fbbf24"
                  delay={0.8}
                >
                  <Activity className="h-5 w-5 text-amber-400" />
                </ProgressRing>
              </div>
            </GlassCard>

            {/* Hours Trained */}
            <GlassCard delay={0.75}>
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-body uppercase tracking-wider text-white/40">
                    Hours Trained
                  </span>
                  <div className="flex items-baseline gap-1">
                    <AnimatedCounter
                      target={14.5}
                      decimals={1}
                      className="font-display text-3xl font-bold text-white/90"
                    />
                    <span className="text-sm text-white/30 font-body">hrs</span>
                  </div>
                </div>
                <ProgressRing
                  progress={72}
                  size={72}
                  strokeWidth={6}
                  gradientFrom="#f97316"
                  gradientTo="#fb923c"
                  delay={0.9}
                >
                  <Timer className="h-5 w-5 text-coral-400" />
                </ProgressRing>
              </div>
            </GlassCard>

            {/* Calories Burned */}
            <GlassCard delay={0.85}>
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-body uppercase tracking-wider text-white/40">
                    Calories Burned
                  </span>
                  <div className="flex items-baseline gap-1">
                    <AnimatedCounter
                      target={8420}
                      className="font-display text-3xl font-bold text-white/90"
                    />
                    <span className="text-sm text-white/30 font-body">cal</span>
                  </div>
                </div>
                <ProgressRing
                  progress={84}
                  size={72}
                  strokeWidth={6}
                  gradientFrom="#10b981"
                  gradientTo="#34d399"
                  delay={1.0}
                >
                  <Flame className="h-5 w-5 text-jade-400" />
                </ProgressRing>
              </div>
            </GlassCard>
          </div>
        </section>
      </div>
    </main>
  );
}
