"use client";

import React, { useState, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Droplets,
  TrendingUp,
  Plus,
  Clock,
  Utensils,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

import { GlassCard } from "@/components/ui/GlassCard";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { ProgressRing } from "@/components/ui/ProgressRing";

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const meals = [
  {
    name: "Breakfast",
    time: "8:00 AM",
    calories: 420,
    color: "#34d399",
    items: [
      { name: "Oatmeal with berries", cal: 280 },
      { name: "Greek yogurt", cal: 140 },
    ],
  },
  {
    name: "Lunch",
    time: "12:30 PM",
    calories: 580,
    color: "#fbbf24",
    items: [
      { name: "Grilled chicken salad", cal: 380 },
      { name: "Whole grain bread", cal: 120 },
      { name: "Apple", cal: 80 },
    ],
  },
  {
    name: "Dinner",
    time: "7:00 PM",
    calories: 650,
    color: "#fb923c",
    items: [
      { name: "Salmon with quinoa", cal: 450 },
      { name: "Steamed vegetables", cal: 120 },
      { name: "Mixed nuts", cal: 80 },
    ],
  },
  {
    name: "Snacks",
    time: "Various",
    calories: 197,
    color: "#2dd4bf",
    items: [
      { name: "Protein bar", cal: 150 },
      { name: "Banana", cal: 47 },
    ],
  },
] as const;

const suggestions = [
  {
    title: "High Protein Bowl",
    subtitle: "Perfect for post-workout recovery",
    cal: 520,
    protein: 45,
    carbs: 38,
    fat: 18,
    borderColor: "border-amber-400",
  },
  {
    title: "Mediterranean Salad",
    subtitle: "Rich in healthy fats and fiber",
    cal: 380,
    protein: 22,
    carbs: 28,
    fat: 24,
    borderColor: "border-jade-400",
  },
  {
    title: "Berry Smoothie Bowl",
    subtitle: "Antioxidant powerhouse",
    cal: 310,
    protein: 18,
    carbs: 45,
    fat: 8,
    borderColor: "border-coral-400",
  },
] as const;

const weeklyData = [
  { day: "Mon", calories: 2100 },
  { day: "Tue", calories: 1950 },
  { day: "Wed", calories: 2250 },
  { day: "Thu", calories: 1800 },
  { day: "Fri", calories: 2200 },
  { day: "Sat", calories: 2050 },
  { day: "Sun", calories: 1847 },
];

/* ------------------------------------------------------------------ */
/*  CUSTOM RECHARTS TOOLTIP                                            */
/* ------------------------------------------------------------------ */

interface TooltipPayloadEntry {
  value: number;
  name: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: string;
}

function ChartTooltipContent({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass rounded-lg px-3 py-2 text-sm font-body">
      <p className="text-white/60 mb-1">{label}</p>
      <p className="text-amber-400 font-semibold">
        {payload[0].value.toLocaleString()} cal
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  MEMOIZED CHART                                                     */
/* ------------------------------------------------------------------ */

const WeeklyChart = React.memo(function WeeklyChart() {
  return (
    <div className="min-h-[250px] w-full">
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart
          data={weeklyData}
          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
        >
          <defs>
            <linearGradient id="calorieGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }}
            domain={[1500, 2500]}
          />
          <RechartsTooltip content={<ChartTooltipContent />} />
          <ReferenceLine
            y={2200}
            stroke="rgba(255,255,255,0.15)"
            strokeDasharray="6 4"
            label={{
              value: "Goal",
              position: "right",
              fill: "rgba(255,255,255,0.35)",
              fontSize: 11,
            }}
          />
          <Area
            type="monotone"
            dataKey="calories"
            stroke="#f59e0b"
            strokeWidth={2}
            fill="url(#calorieGradient)"
            dot={{ r: 4, fill: "#f59e0b", strokeWidth: 0 }}
            activeDot={{ r: 6, fill: "#fbbf24", strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
});

/* ------------------------------------------------------------------ */
/*  WATER GLASS COMPONENT                                              */
/* ------------------------------------------------------------------ */

interface WaterGlassProps {
  filled: boolean;
  index: number;
  onToggle: (index: number) => void;
}

const WaterGlass = React.memo(function WaterGlass({
  filled,
  index,
  onToggle,
}: WaterGlassProps) {
  return (
    <motion.button
      aria-label={`Water glass ${index + 1}, ${filled ? "filled" : "empty"}. Click to toggle.`}
      onClick={() => onToggle(index)}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className={`
        relative w-10 h-12 rounded-b-xl rounded-t-sm overflow-hidden
        transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/50 focus:ring-offset-2 focus:ring-offset-[#0a0a0f]
        ${filled ? "border border-cyan-400/30" : "border border-dashed border-white/20 bg-white/5"}
      `}
    >
      {filled && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "100%" }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-400/30 to-cyan-400/30"
        />
      )}
    </motion.button>
  );
});

/* ------------------------------------------------------------------ */
/*  MAIN PAGE                                                          */
/* ------------------------------------------------------------------ */

export default function NutritionPage() {
  const [filledGlasses, setFilledGlasses] = useState<boolean[]>([
    true,
    true,
    true,
    true,
    true,
    false,
    false,
    false,
  ]);

  const glassCount = useMemo(
    () => filledGlasses.filter(Boolean).length,
    [filledGlasses]
  );

  const liters = useMemo(() => ((glassCount / 8) * 3.2).toFixed(1), [glassCount]);

  const toggleGlass = useCallback((index: number) => {
    setFilledGlasses((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  }, []);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="min-h-screen bg-background font-body">
      {/* Ambient mesh background */}
      <div className="fixed inset-0 mesh-gradient pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* ====== PAGE HEADER ====== */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold gradient-text mb-2">
            Nutrition Tracker
          </h1>
          <p className="text-white/50 font-body text-base sm:text-lg">
            AI-optimized meal planning for peak performance
          </p>
          <p className="text-white/30 font-body text-sm mt-1">{today}</p>
        </motion.header>

        {/* ====== TODAY'S OVERVIEW ====== */}
        <section aria-label="Daily nutrition overview" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Calorie Ring */}
          <GlassCard delay={0.1} className="flex flex-col items-center justify-center gap-3" span={2}>
            <ProgressRing
              progress={84}
              size={180}
              strokeWidth={10}
              gradientFrom="#f59e0b"
              gradientTo="#10b981"
              delay={0.2}
            >
              <div className="flex flex-col items-center">
                <AnimatedCounter
                  target={1847}
                  className="text-3xl font-display font-bold text-white"
                />
                <span className="text-xs text-white/40">/ 2,200 cal</span>
              </div>
            </ProgressRing>
            <p className="text-jade-400 text-sm font-body font-medium">
              353 cal remaining
            </p>
          </GlassCard>

          {/* Protein */}
          <GlassCard delay={0.15}>
            <div className="flex flex-col items-center gap-2">
              <ProgressRing
                progress={83}
                size={90}
                strokeWidth={6}
                gradientFrom="#f59e0b"
                gradientTo="#f97316"
                delay={0.3}
              >
                <div className="flex flex-col items-center">
                  <AnimatedCounter
                    target={124}
                    className="text-lg font-display font-bold text-white"
                  />
                </div>
              </ProgressRing>
              <span className="text-xs text-white/40">/150g</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="text-sm font-body text-white/70">Protein</span>
              </div>
            </div>
          </GlassCard>

          {/* Carbs */}
          <GlassCard delay={0.2}>
            <div className="flex flex-col items-center gap-2">
              <ProgressRing
                progress={79}
                size={90}
                strokeWidth={6}
                gradientFrom="#f97316"
                gradientTo="#ef4444"
                delay={0.35}
              >
                <div className="flex flex-col items-center">
                  <AnimatedCounter
                    target={198}
                    className="text-lg font-display font-bold text-white"
                  />
                </div>
              </ProgressRing>
              <span className="text-xs text-white/40">/250g</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-coral-400" />
                <span className="text-sm font-body text-white/70">Carbs</span>
              </div>
            </div>
          </GlassCard>

          {/* Fat */}
          <GlassCard delay={0.25} className="lg:col-start-4">
            <div className="flex flex-col items-center gap-2">
              <ProgressRing
                progress={83}
                size={90}
                strokeWidth={6}
                gradientFrom="#10b981"
                gradientTo="#14b8a6"
                delay={0.4}
              >
                <div className="flex flex-col items-center">
                  <AnimatedCounter
                    target={58}
                    className="text-lg font-display font-bold text-white"
                  />
                </div>
              </ProgressRing>
              <span className="text-xs text-white/40">/70g</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-jade-400" />
                <span className="text-sm font-body text-white/70">Fat</span>
              </div>
            </div>
          </GlassCard>
        </section>

        {/* ====== MEAL TIMELINE + WATER TRACKER ROW ====== */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          {/* Meal Timeline */}
          <GlassCard delay={0.3} span={2} hover={false}>
            <div className="flex items-center gap-2 mb-6">
              <Utensils className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-display font-semibold text-white">
                Meal Timeline
              </h2>
            </div>

            <div className="relative pl-8">
              {/* Vertical line */}
              <div className="absolute left-3 top-2 bottom-2 w-px bg-white/10" />

              {meals.map((meal, mealIndex) => (
                <motion.div
                  key={meal.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.4 + mealIndex * 0.12,
                    ease: "easeOut",
                  }}
                  className={`relative ${mealIndex < meals.length - 1 ? "mb-6" : ""}`}
                >
                  {/* Timeline dot */}
                  <span
                    className="absolute -left-5 top-1.5 w-3 h-3 rounded-full ring-2 ring-background"
                    style={{ backgroundColor: meal.color }}
                  />

                  {/* Meal header */}
                  <div className="flex items-baseline justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-display font-semibold text-white">
                        {meal.name}
                      </h3>
                      <span className="flex items-center gap-1 text-xs text-white/30">
                        <Clock className="w-3 h-3" />
                        {meal.time}
                      </span>
                    </div>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: meal.color }}
                    >
                      {meal.calories} cal
                    </span>
                  </div>

                  {/* Food items */}
                  <ul className="space-y-0.5">
                    {meal.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex justify-between text-xs text-white/40"
                      >
                        <span>{item.name}</span>
                        <span>{item.cal} cal</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </GlassCard>

          {/* Water Tracker */}
          <GlassCard delay={0.35} hover={false}>
            <div className="flex items-center gap-2 mb-4">
              <Droplets className="w-5 h-5 text-cyan-400" />
              <h2 className="text-lg font-display font-semibold text-white">
                Hydration
              </h2>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <AnimatedCounter
                target={glassCount}
                duration={0.6}
                className="text-2xl font-display font-bold text-white"
              />
              <span className="text-white/40 text-sm">/8 glasses</span>
            </div>

            <p className="text-white/30 text-xs mb-5">
              {liters}L / 3.2L daily target
            </p>

            <div className="flex flex-wrap gap-2">
              {filledGlasses.map((filled, i) => (
                <WaterGlass
                  key={i}
                  index={i}
                  filled={filled}
                  onToggle={toggleGlass}
                />
              ))}
            </div>
          </GlassCard>
        </section>

        {/* ====== AI MEAL SUGGESTIONS ====== */}
        <section aria-label="AI meal suggestions" className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.45 }}
            className="flex items-center gap-2 mb-4"
          >
            <Sparkles className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-display font-semibold text-white">
              AI Suggestions
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {suggestions.map((s, idx) => (
              <GlassCard key={s.title} delay={0.5 + idx * 0.08}>
                <div className={`border-l-2 ${s.borderColor} pl-4`}>
                  <h3 className="text-base font-display font-semibold text-white mb-0.5">
                    {s.title}
                  </h3>
                  <p className="text-xs text-white/40 mb-3">{s.subtitle}</p>

                  <div className="grid grid-cols-4 gap-2 text-center mb-4">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {s.cal}
                      </p>
                      <p className="text-[10px] text-white/30">cal</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-amber-400">
                        {s.protein}g
                      </p>
                      <p className="text-[10px] text-white/30">protein</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-coral-400">
                        {s.carbs}g
                      </p>
                      <p className="text-[10px] text-white/30">carbs</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-jade-400">
                        {s.fat}g
                      </p>
                      <p className="text-[10px] text-white/30">fat</p>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    aria-label={`Add ${s.title} to meal plan`}
                    className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/5 border border-white/10 text-white/70 text-xs font-medium transition-colors hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:ring-offset-2 focus:ring-offset-[#0a0a0f]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add to Plan
                  </motion.button>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* ====== WEEKLY NUTRITION TRENDS ====== */}
        <section aria-label="Weekly nutrition trends" className="mb-12">
          <GlassCard delay={0.65} span={2} hover={false}>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-amber-400" />
              <h2 className="text-lg font-display font-semibold text-white">
                Weekly Trends
              </h2>
            </div>
            <WeeklyChart />
          </GlassCard>
        </section>
      </div>
    </main>
  );
}
