"use client";

import { useEffect, useMemo, useState } from "react";

const greetingsByTime = [
  { label: "morning", start: 5, end: 11, message: "Rise and shine! ☀️" },
  { label: "afternoon", start: 11, end: 17, message: "Hope your afternoon is going smoothly." },
  { label: "evening", start: 17, end: 21, message: "Time to wind down and relax." },
  { label: "night", start: 21, end: 24, message: "Rest up and recharge." },
  { label: "night", start: 0, end: 5, message: "Hello, night owl!" },
];

const fallbackMessage = "Nice to see you here.";

const funGreetings = [
  "👋 Hey there!",
  "🌟 You made it!",
  "💡 Ready for something new?",
  "🚀 Let's make today count.",
  "🎉 High five from the browser tab!",
];

export function GreetingCard() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const timeInfo = useMemo(() => {
    const hours = now.getHours();
    const displayTime = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const matched = greetingsByTime.find(
      (slot) =>
        (slot.start <= slot.end && hours >= slot.start && hours < slot.end) ||
        (slot.start > slot.end && (hours >= slot.start || hours < slot.end)),
    );

    const playfulGreeting =
      funGreetings[now.getDate() % funGreetings.length] ?? funGreetings[0];

    return {
      displayTime,
      message: matched?.message ?? fallbackMessage,
      playfulGreeting,
    };
  }, [now]);

  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-sky-600 via-indigo-600 to-purple-700 p-[1px] shadow-xl shadow-indigo-500/30">
      <div className="relative h-full rounded-[calc(theme(borderRadius.3xl)-1px)] bg-slate-950/90 p-6 text-slate-50 backdrop-blur">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-300/80">
          {timeInfo.displayTime}
        </p>
        <h2 className="mt-4 text-3xl font-semibold leading-tight">
          {timeInfo.playfulGreeting}
        </h2>
        <p className="mt-3 max-w-sm text-base text-slate-300">
          {timeInfo.message} Take a breath, sip some water, and enjoy this calm
          corner of the internet.
        </p>
        <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -left-10 bottom-0 h-28 w-28 rounded-full bg-sky-400/30 blur-3xl" />
      </div>
    </section>
  );
}

