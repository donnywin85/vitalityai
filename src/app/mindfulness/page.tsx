"use client";

import React, { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  Moon,
  CloudRain,
  Waves,
  Trees,
  Wind,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ProgressRing } from "@/components/ui/ProgressRing";

/* -------------------------------------------------------------------------- */
/*  Types                                                                      */
/* -------------------------------------------------------------------------- */

type BreathPhase = "Breathe In" | "Hold" | "Breathe Out";

interface MoodOption {
  label: string;
  color: string;
  bgGlow: string;
  eyes: string;
  mouth: "smile" | "slight" | "neutral" | "frown" | "wavy";
}

interface SoundscapeConfig {
  name: string;
  icon: React.ElementType;
  color: string;
  barColor: string;
  glowColor: string;
}

/* -------------------------------------------------------------------------- */
/*  Constants                                                                   */
/* -------------------------------------------------------------------------- */

const BREATH_CYCLE_MS = 16000;
const PHASE_DURATION_MS = 4000;

const MOODS: MoodOption[] = [
  { label: "Great", color: "text-jade-400", bgGlow: "shadow-jade-400/30", eyes: "bg-jade-400", mouth: "smile" },
  { label: "Good", color: "text-teal-400", bgGlow: "shadow-teal-400/30", eyes: "bg-teal-400", mouth: "slight" },
  { label: "Okay", color: "text-amber-400", bgGlow: "shadow-amber-400/30", eyes: "bg-amber-400", mouth: "neutral" },
  { label: "Low", color: "text-coral-400", bgGlow: "shadow-coral-400/30", eyes: "bg-coral-400", mouth: "frown" },
  { label: "Stressed", color: "text-red-400", bgGlow: "shadow-red-400/20", eyes: "bg-red-400", mouth: "wavy" },
];

const SOUNDSCAPES: SoundscapeConfig[] = [
  { name: "Rain", icon: CloudRain, color: "jade", barColor: "bg-jade-400", glowColor: "shadow-jade-500/20" },
  { name: "Ocean", icon: Waves, color: "teal", barColor: "bg-teal-400", glowColor: "shadow-teal-500/20" },
  { name: "Forest", icon: Trees, color: "amber", barColor: "bg-amber-400", glowColor: "shadow-amber-500/20" },
  { name: "Wind", icon: Wind, color: "white", barColor: "bg-white/40", glowColor: "shadow-white/10" },
];

const TIMER_OPTIONS = [5, 10, 15, 20] as const;

const SLEEP_DATA = [
  { day: "Mon", hours: 7.5 },
  { day: "Tue", hours: 6.8 },
  { day: "Wed", hours: 8.2 },
  { day: "Thu", hours: 7.0 },
  { day: "Fri", hours: 7.5 },
  { day: "Sat", hours: 8.5 },
  { day: "Sun", hours: 7.7 },
];

const STREAK_CALENDAR = [
  true, true, false, true, true, true, true,
  true, false, true, true, true, true, true,
];

const AMBIENT_CIRCLES = [
  { size: 400, top: "10%", left: "5%", opacity: 0.04, duration: 8, color: "jade" },
  { size: 300, top: "60%", right: "10%", opacity: 0.03, duration: 10, color: "teal" },
  { size: 500, top: "30%", left: "50%", opacity: 0.05, duration: 12, color: "amber" },
  { size: 250, top: "80%", left: "20%", opacity: 0.08, duration: 7, color: "jade" },
];

const PARTICLES = [
  { top: "15%", left: "20%", size: 1, opacity: 0.3, duration: 5 },
  { top: "25%", left: "75%", size: 2, opacity: 0.2, duration: 7 },
  { top: "60%", left: "10%", size: 1.5, opacity: 0.35, duration: 4 },
  { top: "70%", left: "85%", size: 1, opacity: 0.25, duration: 6 },
  { top: "40%", left: "30%", size: 2, opacity: 0.4, duration: 8 },
  { top: "80%", left: "60%", size: 1, opacity: 0.2, duration: 5.5 },
  { top: "10%", left: "55%", size: 1.5, opacity: 0.3, duration: 6.5 },
  { top: "50%", left: "45%", size: 1, opacity: 0.25, duration: 4.5 },
];

/* -------------------------------------------------------------------------- */
/*  Helper: get breathing phase from elapsed time                              */
/* -------------------------------------------------------------------------- */

function getBreathPhase(elapsed: number): BreathPhase {
  const position = elapsed % BREATH_CYCLE_MS;
  if (position < PHASE_DURATION_MS) return "Breathe In";
  if (position < PHASE_DURATION_MS * 2) return "Hold";
  if (position < PHASE_DURATION_MS * 3) return "Breathe Out";
  return "Hold";
}

/* -------------------------------------------------------------------------- */
/*  Sub-components                                                             */
/* -------------------------------------------------------------------------- */

/* ---------- Mood Face ---------- */

function MoodFace({ mood, size = 48 }: { mood: MoodOption; size?: number }) {
  const eyeSize = Math.max(3, size * 0.08);
  const eyeSpacing = size * 0.15;
  const eyeY = -size * 0.08;
  const getMouthPath = () => {
    switch (mood.mouth) {
      case "smile":
        return (
          <div
            className="absolute rounded-b-full border-b-2 border-current"
            style={{
              width: size * 0.3,
              height: size * 0.12,
              bottom: `${size * 0.28}px`,
              left: "50%",
              transform: "translateX(-50%)",
            }}
          />
        );
      case "slight":
        return (
          <div
            className="absolute rounded-b-full border-b-2 border-current"
            style={{
              width: size * 0.22,
              height: size * 0.06,
              bottom: `${size * 0.3}px`,
              left: "50%",
              transform: "translateX(-50%)",
            }}
          />
        );
      case "neutral":
        return (
          <div
            className="absolute border-b-2 border-current"
            style={{
              width: size * 0.22,
              bottom: `${size * 0.32}px`,
              left: "50%",
              transform: "translateX(-50%)",
            }}
          />
        );
      case "frown":
        return (
          <div
            className="absolute rounded-t-full border-t-2 border-current"
            style={{
              width: size * 0.22,
              height: size * 0.06,
              bottom: `${size * 0.28}px`,
              left: "50%",
              transform: "translateX(-50%)",
            }}
          />
        );
      case "wavy":
        return (
          <svg
            className="absolute"
            style={{
              width: size * 0.3,
              height: size * 0.12,
              bottom: `${size * 0.26}px`,
              left: "50%",
              transform: "translateX(-50%)",
            }}
            viewBox="0 0 30 10"
            fill="none"
          >
            <path
              d="M3 5 Q8 2 13 5 Q18 8 23 5 Q28 2 30 5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        );
    }
  };

  return (
    <div className={`relative ${mood.color}`} style={{ width: size, height: size }}>
      {/* Eyes */}
      <div
        className={`absolute rounded-full ${mood.eyes}`}
        style={{
          width: eyeSize,
          height: eyeSize,
          top: `${size * 0.35 + eyeY}px`,
          left: `${size / 2 - eyeSpacing - eyeSize / 2}px`,
        }}
      />
      <div
        className={`absolute rounded-full ${mood.eyes}`}
        style={{
          width: eyeSize,
          height: eyeSize,
          top: `${size * 0.35 + eyeY}px`,
          left: `${size / 2 + eyeSpacing - eyeSize / 2}px`,
        }}
      />
      {/* Mouth */}
      {getMouthPath()}
    </div>
  );
}

/* ---------- Sound Waveform ---------- */

function SoundWaveform({ playing, color }: { playing: boolean; color: string }) {
  const barHeights = [0.4, 0.7, 1.0, 0.6, 0.8];
  const delays = [0, 0.15, 0.3, 0.45, 0.6];

  return (
    <div className="flex items-center justify-center gap-[3px] h-6">
      {barHeights.map((maxScale, i) => (
        <motion.div
          key={i}
          className={`w-[3px] rounded-full ${color}`}
          animate={
            playing
              ? {
                  scaleY: [0.3, maxScale, 0.3],
                  opacity: [0.5, 1, 0.5],
                }
              : { scaleY: 0.3, opacity: 0.3 }
          }
          transition={
            playing
              ? {
                  duration: 0.8 + i * 0.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: delays[i],
                }
              : { duration: 0.4 }
          }
          style={{ height: 20, originY: "50%" }}
        />
      ))}
    </div>
  );
}

/* ---------- Sleep Chart (memoized) ---------- */

const SleepChart = React.memo(function SleepChart() {
  const gradientId = "sleep-area-gradient";

  return (
    <div style={{ width: "100%", minHeight: 200, height: 200 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={SLEEP_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#6366f1" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }}
          />
          <YAxis
            domain={[5, 10]}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "rgba(255,255,255,0.3)", fontSize: 11 }}
            tickFormatter={(v: number) => `${v}h`}
          />
          <Tooltip
            contentStyle={{
              background: "rgba(18,18,26,0.95)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 12,
              color: "#e8e8ed",
              fontSize: 12,
            }}
            cursor={{ stroke: "rgba(255,255,255,0.1)" }}
            formatter={(value) => [`${value}h`, "Sleep"]}
          />
          <Area
            type="monotone"
            dataKey="hours"
            stroke="#8b5cf6"
            strokeWidth={2}
            fill={`url(#${gradientId})`}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
});

/* -------------------------------------------------------------------------- */
/*  Main Page Component                                                        */
/* -------------------------------------------------------------------------- */

export default function MindfulnessPage() {
  const prefersReducedMotion = useReducedMotion();

  /* ---- Breathing phase state ---- */
  const [breathPhase, setBreathPhase] = useState<BreathPhase>("Breathe In");
  const breathStartRef = useRef<number>(Date.now());

  useEffect(() => {
    breathStartRef.current = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - breathStartRef.current;
      setBreathPhase(getBreathPhase(elapsed));
    }, 250);
    return () => clearInterval(interval);
  }, []);

  /* ---- Session Timer ---- */
  const [timerDuration, setTimerDuration] = useState<number>(5);
  const [timeRemaining, setTimeRemaining] = useState<number>(5 * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleTimerStart = useCallback(() => {
    setTimerRunning(true);
  }, []);

  const handleTimerPause = useCallback(() => {
    setTimerRunning(false);
  }, []);

  const handleTimerReset = useCallback(() => {
    setTimerRunning(false);
    setTimeRemaining(timerDuration * 60);
  }, [timerDuration]);

  const handleDurationSelect = useCallback((minutes: number) => {
    setTimerDuration(minutes);
    setTimeRemaining(minutes * 60);
    setTimerRunning(false);
  }, []);

  useEffect(() => {
    if (timerRunning && timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerRunning, timeRemaining]);

  const formattedTime = useMemo(() => {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }, [timeRemaining]);

  /* ---- Mood State ---- */
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [moodTimestamp, setMoodTimestamp] = useState<string>("");

  const handleMoodSelect = useCallback((index: number) => {
    setSelectedMood(index);
    setMoodTimestamp(
      new Date().toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
    );
  }, []);

  /* ---- Soundscape State ---- */
  const [playingSounds, setPlayingSounds] = useState<Set<string>>(new Set());

  const toggleSound = useCallback((name: string) => {
    setPlayingSounds((prev) => {
      const next = new Set(prev);
      if (next.has(name)) {
        next.delete(name);
      } else {
        next.add(name);
      }
      return next;
    });
  }, []);

  /* ---- Animation config (reduced motion aware) ---- */
  const breatheAnimation = prefersReducedMotion
    ? {}
    : {
        scale: [1, 1.3, 1.3, 1, 1],
      };

  const breatheTransition = prefersReducedMotion
    ? {}
    : {
        duration: 16,
        repeat: Infinity,
        ease: "easeInOut" as const,
        times: [0, 0.25, 0.5, 0.75, 1],
      };

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6 lg:px-8 max-w-[1600px] mx-auto space-y-8">
      {/* ================================================================== */}
      {/*  1. HERO SECTION                                                    */}
      {/* ================================================================== */}
      <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-2xl glass p-8 sm:p-12 animated-mesh text-center"
      >
        {/* Ambient floating circles */}
        {AMBIENT_CIRCLES.map((circle, i) => (
          <div
            key={i}
            className={`absolute rounded-full pointer-events-none ${
              circle.color === "jade"
                ? "bg-jade-400"
                : circle.color === "teal"
                ? "bg-teal-400"
                : "bg-amber-400"
            }`}
            style={{
              width: circle.size,
              height: circle.size,
              top: circle.top,
              left: circle.left,
              right: (circle as { right?: string }).right,
              opacity: circle.opacity,
              animation: prefersReducedMotion
                ? "none"
                : `float ${circle.duration}s ease-in-out infinite`,
              animationDelay: `${i * 1.5}s`,
              filter: "blur(60px)",
            }}
          />
        ))}

        <div className="relative z-10">
          <h1 className="gradient-text-calm font-display text-4xl lg:text-5xl font-light tracking-wider mb-4">
            Mindful Moments
          </h1>
          <p className="text-white/50 font-body tracking-wider text-sm sm:text-base max-w-md mx-auto font-light">
            Find your inner balance through guided practice
          </p>
        </div>
      </motion.section>

      {/* ================================================================== */}
      {/*  2. BREATHING EXERCISE (Centerpiece)                                */}
      {/* ================================================================== */}
      <GlassCard delay={0.15} span={2} hover={false} className="!p-8 sm:!p-12">
        <div className="flex flex-col items-center justify-center">
          <h2 className="text-lg font-display font-light text-white/60 tracking-wider mb-8">
            Breathing Exercise
          </h2>

          {/* Breathing Circle Container */}
          <div className="relative flex items-center justify-center w-[280px] h-[280px] md:w-[360px] md:h-[360px]">
            {/* Particles */}
            {PARTICLES.map((p, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-jade-400"
                style={{
                  width: p.size * 4,
                  height: p.size * 4,
                  top: p.top,
                  left: p.left,
                  opacity: p.opacity,
                  animation: prefersReducedMotion
                    ? "none"
                    : `float ${p.duration}s ease-in-out infinite`,
                  animationDelay: `${i * 0.7}s`,
                }}
              />
            ))}

            {/* Ring 3 (outermost) */}
            <motion.div
              className="absolute rounded-full border border-jade-400/5"
              style={{ width: "100%", height: "100%" }}
              animate={breatheAnimation}
              transition={{
                ...breatheTransition,
                delay: 1.5,
              }}
            />

            {/* Ring 2 */}
            <motion.div
              className="absolute rounded-full border border-teal-400/10"
              style={{ width: "85%", height: "85%" }}
              animate={breatheAnimation}
              transition={{
                ...breatheTransition,
                delay: 1.0,
              }}
            />

            {/* Ring 1 */}
            <motion.div
              className="absolute rounded-full border border-jade-400/20"
              style={{ width: "78%", height: "78%" }}
              animate={breatheAnimation}
              transition={{
                ...breatheTransition,
                delay: 0.5,
              }}
            />

            {/* Main breathing circle */}
            <motion.div
              className="w-[200px] h-[200px] md:w-[280px] md:h-[280px] rounded-full bg-gradient-to-br from-jade-500/20 to-teal-500/20 flex items-center justify-center backdrop-blur-sm border border-jade-400/10"
              animate={breatheAnimation}
              transition={breatheTransition}
            >
              {/* Phase text */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={breathPhase}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.5 }}
                  className="text-lg md:text-xl font-display font-light tracking-wider text-white/70 select-none"
                >
                  {breathPhase}
                </motion.p>
              </AnimatePresence>
            </motion.div>
          </div>

          <p className="mt-8 text-xs text-white/30 font-body tracking-wider">
            Follow the circle. Breathe naturally.
          </p>
        </div>
      </GlassCard>

      {/* ================================================================== */}
      {/*  Grid: Timer + Mood                                                  */}
      {/* ================================================================== */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* ================================================================ */}
        {/*  3. SESSION TIMER                                                  */}
        {/* ================================================================ */}
        <GlassCard delay={0.25} hover={false}>
          <h2 className="text-lg font-display font-light text-white/60 tracking-wider mb-6 text-center">
            Session Timer
          </h2>

          {/* Timer display */}
          <div className="flex justify-center mb-6">
            <p className="text-5xl font-display font-light tracking-wider text-white/90 tabular-nums">
              {formattedTime}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-3 mb-6">
            {!timerRunning ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleTimerStart}
                disabled={timeRemaining === 0}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-jade-500/20 text-jade-400 border border-jade-500/30 font-body text-sm tracking-wider transition-all duration-300 hover:bg-jade-500/30 disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-jade-500/40"
                aria-label="Start timer"
              >
                <Play className="w-4 h-4" />
                <span>Start</span>
              </motion.button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleTimerPause}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 font-body text-sm tracking-wider transition-all duration-300 hover:bg-amber-500/30 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
                aria-label="Pause timer"
              >
                <Pause className="w-4 h-4" />
                <span>Pause</span>
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleTimerReset}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 text-white/40 border border-white/10 font-body text-sm tracking-wider transition-all duration-300 hover:bg-white/10 hover:text-white/60 focus:outline-none focus:ring-2 focus:ring-white/20"
              aria-label="Reset timer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </motion.button>
          </div>

          {/* Duration selector pills */}
          <div className="flex items-center justify-center gap-2">
            {TIMER_OPTIONS.map((min) => (
              <motion.button
                key={min}
                onClick={() => handleDurationSelect(min)}
                className={`relative px-4 py-1.5 rounded-full text-sm font-body tracking-wider transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-jade-500/40 ${
                  timerDuration === min
                    ? "text-jade-400"
                    : "text-white/40 hover:text-white/60"
                }`}
                aria-label={`Set timer to ${min} minutes`}
              >
                {timerDuration === min && (
                  <motion.div
                    layoutId="timer-pill"
                    className="absolute inset-0 rounded-full bg-jade-500/15 border border-jade-500/30"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{min}m</span>
              </motion.button>
            ))}
          </div>
        </GlassCard>

        {/* ================================================================ */}
        {/*  4. MOOD TRACKER                                                   */}
        {/* ================================================================ */}
        <GlassCard delay={0.3} hover={false}>
          <h2 className="text-lg font-display font-light text-white/60 tracking-wider mb-6 text-center">
            How are you feeling?
          </h2>

          {/* Mood options */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6">
            {MOODS.map((mood, i) => (
              <motion.button
                key={mood.label}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleMoodSelect(i)}
                className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-white/20 ${
                  selectedMood === i
                    ? `bg-white/10 border-2 ${
                        mood.color.replace("text-", "border-")
                      } shadow-lg ${mood.bgGlow}`
                    : "bg-white/5 border border-white/10 hover:bg-white/[0.08]"
                }`}
                aria-label={`Set mood to ${mood.label}`}
              >
                {/* Ripple effect on select */}
                {selectedMood === i && (
                  <motion.div
                    className={`absolute inset-0 rounded-full ${
                      mood.color.replace("text-", "bg-")
                    }`}
                    initial={{ opacity: 0.3, scale: 1 }}
                    animate={{ opacity: 0, scale: 1.6 }}
                    transition={{ duration: 0.6 }}
                  />
                )}
                <MoodFace mood={mood} size={selectedMood === i ? 40 : 36} />
              </motion.button>
            ))}
          </div>

          {/* Mood labels */}
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-4">
            {MOODS.map((mood, i) => (
              <span
                key={mood.label}
                className={`text-[10px] sm:text-xs font-body tracking-wider w-14 sm:w-16 text-center transition-colors duration-300 ${
                  selectedMood === i ? mood.color : "text-white/30"
                }`}
              >
                {mood.label}
              </span>
            ))}
          </div>

          {/* Selected mood display */}
          <AnimatePresence>
            {selectedMood !== null && (
              <motion.div
                initial={{ opacity: 0, y: 10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -10, height: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="glass rounded-xl p-3 text-center mt-2">
                  <p className="text-sm font-body text-white/60 tracking-wider">
                    Today&apos;s mood:{" "}
                    <span className={MOODS[selectedMood].color}>
                      {MOODS[selectedMood].label}
                    </span>
                  </p>
                  <p className="text-xs text-white/30 font-body mt-1">
                    Recorded at {moodTimestamp}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </GlassCard>
      </section>

      {/* ================================================================== */}
      {/*  5. SLEEP QUALITY SECTION                                            */}
      {/* ================================================================== */}
      <GlassCard delay={0.35} span={2} hover={false}>
        <div className="flex items-center gap-2 mb-6">
          <Moon className="w-5 h-5 text-purple-400" />
          <h2 className="text-lg font-display font-light text-white/60 tracking-wider">
            Sleep Insights
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {/* Sleep Score */}
          <div className="flex flex-col items-center gap-3">
            <ProgressRing
              progress={85}
              size={100}
              strokeWidth={8}
              gradientFrom="#8b5cf6"
              gradientTo="#6366f1"
              delay={0.3}
            >
              <AnimatedCounter
                target={85}
                className="text-2xl font-display font-light text-white"
              />
            </ProgressRing>
            <p className="text-xs text-white/40 font-body tracking-wider">
              Sleep Score
            </p>
          </div>

          {/* Sleep chart */}
          <div className="md:col-span-2">
            <SleepChart />
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-4 border-t border-white/5">
          <div className="text-center">
            <p className="text-sm font-display text-white/80 tracking-wider">7h 36m</p>
            <p className="text-xs text-white/30 font-body tracking-wider mt-1">Average</p>
          </div>
          <div className="text-center">
            <p className="text-sm font-display text-white/80 tracking-wider">8h 30m</p>
            <p className="text-xs text-white/30 font-body tracking-wider mt-1">Best Night</p>
          </div>
          <div className="text-center">
            <p className="text-sm font-display text-white/80 tracking-wider">82%</p>
            <p className="text-xs text-white/30 font-body tracking-wider mt-1">Consistency</p>
          </div>
        </div>
      </GlassCard>

      {/* ================================================================== */}
      {/*  6. SOUNDSCAPES                                                      */}
      {/* ================================================================== */}
      <section>
        <h2 className="text-lg font-display font-light text-white/60 tracking-wider mb-4 px-1">
          Soundscapes
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {SOUNDSCAPES.map((sound, i) => {
            const isPlaying = playingSounds.has(sound.name);
            const IconComponent = sound.icon;
            const iconColor =
              sound.color === "jade"
                ? "text-jade-400"
                : sound.color === "teal"
                ? "text-teal-400"
                : sound.color === "amber"
                ? "text-amber-400"
                : "text-white/60";

            return (
              <motion.div key={sound.name} whileHover={{ scale: 1.03 }}>
                <GlassCard
                  delay={0.4 + i * 0.08}
                  hover={false}
                  className={`cursor-pointer transition-shadow duration-500 ${
                    isPlaying ? `shadow-lg ${sound.glowColor}` : ""
                  }`}
                >
                  <button
                    onClick={() => toggleSound(sound.name)}
                    className="w-full flex flex-col items-center gap-3 py-2 focus:outline-none"
                    aria-label={`${isPlaying ? "Stop" : "Play"} ${sound.name} sound`}
                  >
                    <IconComponent
                      className={`w-7 h-7 transition-all duration-500 ${iconColor} ${
                        isPlaying ? "opacity-100" : "opacity-50"
                      }`}
                    />
                    <span
                      className={`text-sm font-display tracking-wider transition-colors duration-500 ${
                        isPlaying ? iconColor : "text-white/40"
                      }`}
                    >
                      {sound.name}
                    </span>
                    <SoundWaveform playing={isPlaying} color={sound.barColor} />
                  </button>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ================================================================== */}
      {/*  7. STREAK COUNTER                                                   */}
      {/* ================================================================== */}
      <GlassCard delay={0.55} hover={false}>
        <div className="flex flex-col items-center text-center">
          <h2 className="text-lg font-display font-light text-white/60 tracking-wider mb-4">
            Practice Streak
          </h2>

          {/* Flame + counter */}
          <div className="flex items-center gap-3 mb-2">
            <motion.span
              className="text-4xl select-none"
              animate={
                prefersReducedMotion
                  ? {}
                  : {
                      scale: [1, 1.15, 1, 1.1, 1],
                      rotate: [0, -3, 3, -2, 0],
                    }
              }
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              aria-hidden="true"
            >
              🔥
            </motion.span>
            <AnimatedCounter
              target={12}
              className="text-5xl font-display font-light text-white tracking-wider"
              suffix=" days"
            />
          </div>

          <p className="text-xs text-white/30 font-body tracking-wider mb-6">
            Your longest streak: 21 days
          </p>

          {/* Calendar dots - last 14 days */}
          <div className="flex items-center justify-center gap-2 flex-wrap max-w-xs">
            {STREAK_CALENDAR.map((practiced, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + i * 0.05, duration: 0.3 }}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  practiced
                    ? "bg-jade-400/80 shadow-sm shadow-jade-400/30"
                    : "bg-white/10"
                }`}
                title={`Day ${i + 1}: ${practiced ? "Practiced" : "Missed"}`}
              />
            ))}
          </div>
          <p className="text-[10px] text-white/20 font-body tracking-wider mt-2">
            Last 14 days
          </p>
        </div>
      </GlassCard>

      {/* Bottom spacer */}
      <div className="h-8" />
    </div>
  );
}
