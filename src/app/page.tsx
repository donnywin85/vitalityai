"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  Heart,
  Moon,
  Footprints,
  Brain,
  Dumbbell,
  Sparkles,
  BarChart3,
  Apple,
  Clock,
  Flame,
  MapPin,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { TypewriterText } from "@/components/ui/TypewriterText";

/* -------------------------------------------------------------------------- */
/*  Data                                                                       */
/* -------------------------------------------------------------------------- */

const weeklyData = [
  { day: "Mon", Strength: 45, Cardio: 30, Yoga: 0 },
  { day: "Tue", Strength: 0, Cardio: 45, Yoga: 30 },
  { day: "Wed", Strength: 60, Cardio: 0, Yoga: 0 },
  { day: "Thu", Strength: 0, Cardio: 60, Yoga: 20 },
  { day: "Fri", Strength: 50, Cardio: 20, Yoga: 0 },
  { day: "Sat", Strength: 0, Cardio: 0, Yoga: 60 },
  { day: "Sun", Strength: 30, Cardio: 30, Yoga: 30 },
];

const exercises = [
  { name: "Bench Press", detail: "4 x 10", icon: Dumbbell },
  { name: "Overhead Press", detail: "3 x 12", icon: Dumbbell },
  { name: "Pull-ups", detail: "4 x 8", icon: Dumbbell },
  { name: "Dumbbell Rows", detail: "3 x 12", icon: Dumbbell },
];

const aiMessages = [
  {
    text: "Your sleep quality improved 12% this week. The earlier bedtime is working!",
    time: "2 min ago",
    delay: 0.1,
  },
  {
    text: "Based on your recovery data, today is optimal for high-intensity training.",
    time: "15 min ago",
    delay: 0.3,
  },
  {
    text: "You\u2019re 234 calories under your protein goal. Consider a post-workout shake.",
    time: "1 hour ago",
    delay: 0.5,
  },
  {
    text: "Great job hitting your step goal 5 days in a row! \ud83d\udd25",
    time: "3 hours ago",
    delay: 0.7,
  },
];

const sleepStages = [
  { label: "REM", pct: 22, color: "bg-purple-500" },
  { label: "Deep", pct: 30, color: "bg-blue-500" },
  { label: "Light", pct: 40, color: "bg-teal-400" },
  { label: "Awake", pct: 8, color: "bg-orange-400" },
];

const sparklinePoints = "0,30 10,28 20,35 30,25 40,38 50,20 55,40 60,15 70,32 80,28 90,35 100,30";

/* -------------------------------------------------------------------------- */
/*  Sub-components (memoised for chart-heavy cards)                            */
/* -------------------------------------------------------------------------- */

const WeeklyChart = React.memo(function WeeklyChart() {
  return (
    <div style={{ width: "100%", minHeight: 220, height: 220 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={weeklyData} barGap={2} barCategoryGap="20%">
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }}
          />
          <YAxis hide />
          <Tooltip
            contentStyle={{
              background: "rgba(18,18,26,0.95)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 12,
              color: "#e8e8ed",
              fontSize: 12,
            }}
            cursor={{ fill: "rgba(255,255,255,0.03)" }}
          />
          <Legend
            wrapperStyle={{ fontSize: 11, color: "rgba(255,255,255,0.5)" }}
          />
          <Bar
            dataKey="Strength"
            stackId="a"
            fill="#f59e0b"
            radius={[0, 0, 0, 0]}
          />
          <Bar
            dataKey="Cardio"
            stackId="a"
            fill="#f97316"
            radius={[0, 0, 0, 0]}
          />
          <Bar
            dataKey="Yoga"
            stackId="a"
            fill="#10b981"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
});

const StressGauge = React.memo(function StressGauge() {
  const gaugeId = "stress-gauge-gradient";
  const value = 28;
  const angle = (value / 100) * 180 - 90;

  return (
    <svg viewBox="0 0 120 70" className="w-full max-w-[180px]">
      <defs>
        <linearGradient id={gaugeId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="50%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#ef4444" />
        </linearGradient>
      </defs>
      {/* Background arc */}
      <path
        d="M 10 65 A 50 50 0 0 1 110 65"
        fill="none"
        stroke="rgba(255,255,255,0.07)"
        strokeWidth="8"
        strokeLinecap="round"
      />
      {/* Colored arc */}
      <path
        d="M 10 65 A 50 50 0 0 1 110 65"
        fill="none"
        stroke={`url(#${gaugeId})`}
        strokeWidth="8"
        strokeLinecap="round"
      />
      {/* Needle */}
      <line
        x1="60"
        y1="65"
        x2={60 + 38 * Math.cos((angle * Math.PI) / 180)}
        y2={65 + 38 * Math.sin((angle * Math.PI) / 180)}
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="60" cy="65" r="4" fill="white" />
    </svg>
  );
});

const HeartSparkline = React.memo(function HeartSparkline() {
  return (
    <svg viewBox="0 0 100 50" className="w-full h-10 mt-2" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sparkline-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
      </defs>
      <polyline
        points={sparklinePoints}
        fill="none"
        stroke="url(#sparkline-grad)"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
});

/* -------------------------------------------------------------------------- */
/*  Macro progress bar                                                         */
/* -------------------------------------------------------------------------- */

function MacroBar({
  label,
  current,
  target,
  pct,
  gradient,
  delay,
}: {
  label: string;
  current: number;
  target: number;
  pct: number;
  gradient: string;
  delay: number;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs">
        <span className="text-white/60 font-body">{label}</span>
        <span className="text-white/40 font-body">
          <AnimatedCounter target={current} className="text-white/80" />g / {target}g
        </span>
      </div>
      <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${gradient}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.2, delay, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Main Dashboard                                                             */
/* -------------------------------------------------------------------------- */

export default function DashboardPage() {
  const dateString = useMemo(() => {
    return new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }, []);

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  }, []);

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8 max-w-[1600px] mx-auto space-y-6">
      {/* ------------------------------------------------------------------ */}
      {/*  1. TOP WELCOME BANNER                                              */}
      {/* ------------------------------------------------------------------ */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-2xl glass p-6 sm:p-8 animated-mesh"
      >
        <div className="relative z-10">
          <p className="text-white/40 text-sm font-body mb-1">{dateString}</p>
          <h1 className="text-3xl sm:text-4xl font-display font-bold gradient-text mb-3">
            {greeting}, Alex
          </h1>
          <div className="text-white/60 font-body text-sm sm:text-base max-w-xl">
            <TypewriterText
              text="Your consistency this week is exceptional. Keep pushing toward your goals!"
              speed={30}
              delay={600}
              cursor
            />
          </div>
        </div>
      </motion.section>

      {/* ------------------------------------------------------------------ */}
      {/*  2. WELLNESS SCORE                                                  */}
      {/* ------------------------------------------------------------------ */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="glass rounded-2xl p-6 sm:p-8 flex flex-col items-center"
      >
        <ProgressRing
          progress={87}
          size={200}
          strokeWidth={12}
          gradientFrom="#f59e0b"
          gradientTo="#10b981"
          delay={0.3}
        >
          <div className="flex flex-col items-center">
            <AnimatedCounter
              target={87}
              className="text-5xl font-display font-bold text-white"
            />
            <span className="text-white/50 text-xs font-body mt-1">
              Wellness Score
            </span>
          </div>
        </ProgressRing>

        {/* Sub-scores */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-8 w-full max-w-lg">
          {[
            { label: "Fitness", pct: 92, from: "#f59e0b", to: "#f97316" },
            { label: "Nutrition", pct: 85, from: "#10b981", to: "#14b8a6" },
            { label: "Sleep", pct: 78, from: "#8b5cf6", to: "#6366f1" },
            { label: "Mindfulness", pct: 91, from: "#06b6d4", to: "#0ea5e9" },
          ].map((s, i) => (
            <div key={s.label} className="flex flex-col items-center gap-1">
              <ProgressRing
                progress={s.pct}
                size={60}
                strokeWidth={5}
                gradientFrom={s.from}
                gradientTo={s.to}
                delay={0.4 + i * 0.1}
              >
                <span className="text-xs font-display font-semibold text-white">
                  {s.pct}%
                </span>
              </ProgressRing>
              <span className="text-[11px] text-white/50 font-body mt-1">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </motion.section>

      {/* ------------------------------------------------------------------ */}
      {/*  3. BENTO GRID                                                      */}
      {/* ------------------------------------------------------------------ */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* ---- a) HEART RATE ---- */}
        <GlassCard delay={0.1}>
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5 text-red-400 animate-pulse" />
            <span className="text-sm font-display font-semibold text-white/70">
              Heart Rate
            </span>
          </div>
          <div className="flex items-baseline gap-1">
            <AnimatedCounter
              target={72}
              className="text-4xl font-display font-bold text-white"
            />
            <span className="text-white/40 text-sm font-body">bpm</span>
          </div>
          <HeartSparkline />
          <div className="flex justify-between mt-3 text-[11px] text-white/40 font-body">
            <span>
              Resting{" "}
              <span className="text-white/60">62</span>
            </span>
            <span>
              Active{" "}
              <span className="text-white/60">145</span>
            </span>
            <span>
              Max{" "}
              <span className="text-white/60">178</span>
            </span>
          </div>
        </GlassCard>

        {/* ---- b) SLEEP ---- */}
        <GlassCard delay={0.15}>
          <div className="flex items-center gap-2 mb-3">
            <Moon className="w-5 h-5 text-indigo-400" />
            <span className="text-sm font-display font-semibold text-white/70">
              Last Night&apos;s Sleep
            </span>
          </div>
          <p className="text-3xl font-display font-bold text-white mb-1">
            7h 42m
          </p>
          <div className="flex items-center gap-2 text-xs text-white/50 font-body mb-4">
            <span>Sleep Score:</span>
            <AnimatedCounter
              target={85}
              className="text-white/80 font-semibold"
            />
          </div>
          {/* Stacked bar */}
          <div className="flex h-3 rounded-full overflow-hidden">
            {sleepStages.map((s) => (
              <motion.div
                key={s.label}
                className={`${s.color} h-full`}
                initial={{ width: 0 }}
                animate={{ width: `${s.pct}%` }}
                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              />
            ))}
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-white/40 font-body">
            {sleepStages.map((s) => (
              <span key={s.label}>
                {s.label} {s.pct}%
              </span>
            ))}
          </div>
        </GlassCard>

        {/* ---- c) STEPS ---- */}
        <GlassCard delay={0.2}>
          <div className="flex items-center gap-2 mb-3">
            <Footprints className="w-5 h-5 text-jade-400" />
            <span className="text-sm font-display font-semibold text-white/70">
              Steps Today
            </span>
          </div>
          <div className="flex justify-center my-2">
            <ProgressRing
              progress={73}
              size={100}
              strokeWidth={7}
              gradientFrom="#10b981"
              gradientTo="#14b8a6"
              delay={0.4}
            >
              <AnimatedCounter
                target={7342}
                className="text-lg font-display font-bold text-white"
              />
            </ProgressRing>
          </div>
          <div className="flex justify-center gap-4 mt-2 text-xs text-white/40 font-body">
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" /> 3.2 km
            </span>
            <span className="flex items-center gap-1">
              <Flame className="w-3 h-3" /> 245 cal
            </span>
          </div>
        </GlassCard>

        {/* ---- d) STRESS LEVEL ---- */}
        <GlassCard delay={0.25}>
          <div className="flex items-center gap-2 mb-3">
            <Brain className="w-5 h-5 text-cyan-400" />
            <span className="text-sm font-display font-semibold text-white/70">
              Stress Level
            </span>
          </div>
          <div className="flex justify-center my-2">
            <StressGauge />
          </div>
          <div className="flex items-center justify-center gap-2 mt-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-sm font-display font-semibold text-emerald-400">
              Low
            </span>
          </div>
          <p className="text-center text-xs text-white/40 font-body mt-1">
            <AnimatedCounter target={28} className="text-white/60" /> / 100
          </p>
        </GlassCard>

        {/* ---- e) TODAY'S WORKOUT (span 2) ---- */}
        <GlassCard delay={0.3} span={2}>
          <div className="flex items-center gap-2 mb-4">
            <Dumbbell className="w-5 h-5 text-amber-400" />
            <span className="text-sm font-display font-semibold text-white/70">
              AI Recommended Workout
            </span>
          </div>
          <h3 className="text-xl font-display font-bold text-white mb-1">
            Upper Body Strength
          </h3>
          <p className="text-xs text-white/40 font-body mb-4 flex items-center gap-2">
            <Clock className="w-3 h-3" /> 45 min
            <span className="mx-1">&bull;</span>
            <Flame className="w-3 h-3" /> ~320 cal
          </p>
          <div className="space-y-2 mb-5">
            {exercises.map((ex, i) => (
              <motion.div
                key={ex.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="flex items-center justify-between bg-white/[0.03] rounded-xl px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <ex.icon className="w-4 h-4 text-amber-400/60" />
                  <span className="text-sm font-body text-white/80">
                    {ex.name}
                  </span>
                </div>
                <span className="text-xs font-body text-white/40">
                  {ex.detail}
                </span>
              </motion.div>
            ))}
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-3 rounded-xl font-display font-semibold text-sm text-white bg-gradient-to-r from-amber-500 to-coral-500 shadow-lg shadow-amber-500/20 transition-shadow hover:shadow-amber-500/30"
            aria-label="Start workout"
          >
            Start Workout
          </motion.button>
        </GlassCard>

        {/* ---- f) AI COACHING (span 2) ---- */}
        <GlassCard delay={0.35} span={2}>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-amber-400" />
            <span className="text-sm font-display font-semibold text-white/70">
              AI Insights
            </span>
          </div>
          <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
            {aiMessages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + msg.delay }}
                className={`rounded-xl px-4 py-3 font-body text-sm text-white/80 ${
                  i % 2 === 0
                    ? "bg-white/[0.04]"
                    : "bg-white/[0.06]"
                }`}
              >
                <p>{msg.text}</p>
                <span className="block text-[10px] text-white/30 mt-1.5">
                  {msg.time}
                </span>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* ---- g) WEEKLY ACTIVITY (span 2) ---- */}
        <GlassCard delay={0.4} span={2}>
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-coral-400" />
            <span className="text-sm font-display font-semibold text-white/70">
              Weekly Activity
            </span>
          </div>
          <WeeklyChart />
        </GlassCard>

        {/* ---- h) NUTRITION SUMMARY (span 2) ---- */}
        <GlassCard delay={0.45} span={2}>
          <div className="flex items-center gap-2 mb-4">
            <Apple className="w-5 h-5 text-jade-400" />
            <span className="text-sm font-display font-semibold text-white/70">
              Today&apos;s Nutrition
            </span>
          </div>
          <div className="flex items-baseline gap-1 mb-5">
            <AnimatedCounter
              target={1847}
              className="text-3xl font-display font-bold text-white"
            />
            <span className="text-white/40 text-sm font-body">/ 2,200 cal</span>
          </div>
          <div className="space-y-4">
            <MacroBar
              label="Protein"
              current={124}
              target={150}
              pct={83}
              gradient="bg-gradient-to-r from-amber-500 to-amber-400"
              delay={0.5}
            />
            <MacroBar
              label="Carbs"
              current={198}
              target={250}
              pct={79}
              gradient="bg-gradient-to-r from-coral-500 to-coral-400"
              delay={0.6}
            />
            <MacroBar
              label="Fat"
              current={58}
              target={70}
              pct={83}
              gradient="bg-gradient-to-r from-jade-500 to-jade-400"
              delay={0.7}
            />
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
