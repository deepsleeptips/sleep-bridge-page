"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Star, Moon, Brain, Zap, Shield, ChevronRight, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const testimonials = [
  {
    name: "Sarah M.",
    age: 47,
    location: "Austin, TX",
    stars: 5,
    text: "I went from waking up 4–5 times a night to sleeping straight through for 8 hours. My brain fog disappeared within the first week.",
    initials: "SM",
    color: "bg-indigo-500",
  },
  {
    name: "James R.",
    age: 54,
    location: "Portland, OR",
    stars: 5,
    text: "I was skeptical, but nothing else had worked in 3 years. This changed everything. I feel like myself again.",
    initials: "JR",
    color: "bg-purple-500",
  },
  {
    name: "Linda K.",
    age: 41,
    location: "Miami, FL",
    stars: 5,
    text: "My doctor was amazed at how quickly my sleep scores improved. I have more energy than I did in my 30s.",
    initials: "LK",
    color: "bg-blue-500",
  },
];

const benefits = [
  { icon: Moon, text: "Fall asleep in under 15 minutes — naturally" },
  { icon: Brain, text: "Wake up with crystal-clear mental focus" },
  { icon: Zap, text: "Sustained all-day energy without caffeine crashes" },
  { icon: Shield, text: "100% drug-free, non-habit forming formula" },
  { icon: CheckCircle, text: "Clinically-studied ingredients backed by science" },
  { icon: Star, text: "Loved by 47,000+ verified customers" },
];

const sleepProblems = [
  "Still tired after 8 hours in bed",
  "Brain fog that won't clear by noon",
  "Lying awake with racing thoughts",
  "Waking up 2–4 times per night",
  "Feeling anxious or irritable for no reason",
];

const quizOptions = [
  { label: "1–2 nights per week", score: 1 },
  { label: "3–4 nights per week", score: 2 },
  { label: "5–6 nights per week", score: 3 },
  { label: "Every single night", score: 4 },
];

export default function BridgePage() {
  const [quizStep, setQuizStep] = useState(0); // 0=not started, 1=question, 2=result
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);

  const startQuiz = () => {
    setQuizStep(1);
    setProgress(50);
  };

  const submitQuiz = () => {
    setQuizStep(2);
    setProgress(100);
  };

  const handleCTA = () => {
    window.open("https://getyusleep.com/vsl/?affiliate=skyhi&tid=bridge", "_blank");
  };

  return (
    <div className="min-h-screen bg-[#f8f7f4] font-sans">
      {/* Top urgency bar */}
      <div className="bg-amber-500 text-white text-center py-2 px-4 text-sm font-semibold">
        ⚡ Limited Time: Free Shipping on Your First Order — Offer Ends Tonight
      </div>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#0d1b4b] to-[#1a2d6b] text-white py-16 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <Badge className="mb-4 bg-amber-400 text-gray-900 font-bold text-sm px-3 py-1 hover:bg-amber-400">
            As Seen In: Healthline · WebMD · Sleep Foundation
          </Badge>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold leading-tight mb-6"
          >
            If You{"'"}re Tired All Day But{" "}
            <span className="text-amber-400">Can{"'"}t Sleep at Night</span>
            {" "}— Doctors Say This Is Why
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-blue-100 mb-8 leading-relaxed"
          >
            A groundbreaking discovery reveals the hidden reason 68% of adults
            never reach deep, restorative sleep — and the simple nightly ritual
            that fixes it in days, not months.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <Button
              onClick={handleCTA}
              className="bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold text-lg px-8 py-6 rounded-full shadow-lg"
            >
              Discover The Sleep Fix <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
            <p className="mt-3 text-blue-200 text-sm">
              ✓ 60-Day Money Back Guarantee &nbsp;|&nbsp; ✓ No Prescription Needed
            </p>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-5 mb-8">
            <AlertCircle className="h-6 w-6 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-gray-900 mb-1">Sound familiar?</p>
              <p className="text-gray-600 text-sm">
                If you{"'"}re experiencing any of these, your brain may be stuck in a
                {" "}<strong>sleep deficit loop</strong> — and regular sleep hygiene tips
                won{"'"}t fix it.
              </p>
            </div>
          </div>
          <ul className="space-y-3">
            {sleepProblems.map((problem, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-3 text-gray-800 font-medium"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-red-400 flex-shrink-0" />
                {problem}
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quiz Section */}
      <section className="py-14 px-4 bg-indigo-50">
        <div className="max-w-xl mx-auto text-center">
          {quizStep === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                🔍 Take the Free Sleep Score Quiz
              </h2>
              <p className="text-gray-600 mb-6">
                Find out how severe your sleep deficit is — and get a personalized
                recommendation in 30 seconds.
              </p>
              <Button
                onClick={startQuiz}
                className="bg-indigo-700 hover:bg-indigo-800 text-white font-bold px-8 py-5 rounded-full text-lg"
              >
                Start Quiz — It{"'"}s Free
              </Button>
            </motion.div>
          )}

          {quizStep === 1 && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Progress value={progress} className="mb-6 h-2" />
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                How many nights per week do you struggle to stay asleep or feel
                rested?
              </h3>
              <div className="space-y-3 text-left">
                {quizOptions.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedOption(i)}
                    className={`w-full text-left px-5 py-4 rounded-xl border-2 font-medium transition-all ${
                      selectedOption === i
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : "border-gray-200 bg-white text-gray-700 hover:border-indigo-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {selectedOption !== null && (
                <Button
                  onClick={submitQuiz}
                  className="mt-6 bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold px-8 py-5 rounded-full text-lg w-full"
                >
                  See My Result <ChevronRight className="ml-1 h-5 w-5" />
                </Button>
              )}
            </motion.div>
          )}

          {quizStep === 2 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl p-8 shadow-lg"
            >
              <Progress value={progress} className="mb-6 h-2" />
              <div className="text-4xl mb-3">😴</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Your Sleep Score:{" "}
                <span className="text-red-500">
                  {selectedOption !== null ? ["Mild", "Moderate", "Significant", "Critical"][selectedOption] : "Significant"} Deficit
                </span>
              </h3>
              <p className="text-gray-600 mb-6">
                Based on your answers, your brain is likely not completing its deep
                sleep cycles. This directly impacts focus, mood, and metabolism.
                The good news? It{"'"}s fixable — quickly.
              </p>
              <Button
                onClick={handleCTA}
                className="bg-indigo-700 hover:bg-indigo-800 text-white font-bold px-8 py-5 rounded-full text-lg w-full"
              >
                Get My Personalized Sleep Plan <ChevronRight className="ml-1 h-5 w-5" />
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-14 px-4 bg-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-3">
            What Deep Sleep Really Feels Like
          </h2>
          <p className="text-center text-gray-500 mb-10">
            When your brain gets true restorative sleep, everything changes.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                className="flex items-start gap-3 bg-indigo-50 rounded-xl p-4"
              >
                <b.icon className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                <span className="text-gray-800 font-medium text-sm">{b.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-14 px-4 bg-[#0d1b4b] text-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-2">
            Real People. Real Results.
          </h2>
          <p className="text-center text-blue-200 mb-10 text-sm">
            Over 47,000 verified customer reviews
          </p>
          <div className="space-y-5">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur rounded-xl p-5"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`h-10 w-10 rounded-full ${t.color} flex items-center justify-center font-bold text-white text-sm flex-shrink-0`}>
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold">
                      {t.name}, {t.age}
                    </p>
                    <p className="text-blue-300 text-xs">{t.location}</p>
                  </div>
                  <div className="ml-auto flex">
                    {Array.from({ length: t.stars }).map((_, si) => (
                      <Star key={si} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
                <p className="text-blue-100 text-sm leading-relaxed">
                  &ldquo;{t.text}&rdquo;
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 bg-gradient-to-b from-amber-50 to-white text-center">
        <div className="max-w-xl mx-auto">
          <div className="text-5xl mb-4">🌙</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Your Best Sleep Starts Tonight
          </h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Join 47,000+ people who finally broke free from exhaustion, brain fog,
            and restless nights. The formula is simple — and it{"'"}s waiting for you.
          </p>
          <Button
            onClick={handleCTA}
            className="bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold text-xl px-10 py-7 rounded-full shadow-xl w-full sm:w-auto"
          >
            Yes — I Want Deep Sleep Tonight{" "}
            <ChevronRight className="ml-2 h-6 w-6" />
          </Button>
          <div className="mt-5 flex items-center justify-center gap-6 text-sm text-gray-500">
            <span>✓ 60-Day Guarantee</span>
            <span>✓ Free Shipping</span>
            <span>✓ Ships in 24hrs</span>
          </div>
          <p className="mt-6 text-xs text-gray-400">
            * These statements have not been evaluated by the FDA. This product is
            not intended to diagnose, treat, cure, or prevent any disease.
            Individual results may vary.
          </p>
        </div>
      </section>
    </div>
  );
}
