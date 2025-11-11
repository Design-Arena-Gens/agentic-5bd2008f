import Link from "next/link";
import { GreetingCard } from "@/components/greeting-card";

export default function Home() {
  const quickIdeas = [
    {
      title: "Share a wave",
      description:
        "Drop a quick hello to someone who might need it. A kind word goes further than you think.",
      href: "https://www.randomactsofkindness.org/",
    },
    {
      title: "Take a mindful minute",
      description:
        "Step away, stretch, and give yourself sixty seconds to reset your focus.",
      href: "https://www.calm.com/blog/take-a-break",
    },
    {
      title: "Note today's win",
      description:
        "Write one sentence about something that went well. Celebrate the small stuff.",
      href: "https://www.futureme.org/",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-16 px-6 py-16 md:px-10 md:py-24">
        <section className="relative overflow-hidden rounded-4xl border border-white/10 bg-slate-900/60 px-8 py-12 shadow-xl shadow-indigo-700/20 backdrop-blur-lg sm:px-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.35),_transparent_55%)]" />
          <div className="relative z-10 flex flex-col gap-6 sm:max-w-2xl">
            <span className="inline-flex w-fit rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs uppercase tracking-[0.4em] text-white/70">
              Hi
            </span>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Hello! Thanks for stopping by.
            </h1>
            <p className="text-lg text-slate-200/80">
              This little page is a gentle reminder that it is okay to slow down
              and simply say hi. Take a moment, breathe deeply, and let the
              world catch up with you.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                className="inline-flex items-center justify-center rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
                href="https://letterstoanewdeveloper.com/2020/06/22/just-say-hi/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read a quick note on saying hi
              </Link>
              <Link
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
                href="https://nextjs.org/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Built with Next.js
              </Link>
            </div>
          </div>
        </section>

        <GreetingCard />

        <section className="grid gap-6 md:grid-cols-3">
          {quickIdeas.map((idea) => (
            <article
              key={idea.title}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-100 transition hover:border-white/20 hover:bg-white/10"
            >
              <div className="space-y-3">
                <h2 className="text-xl font-medium">{idea.title}</h2>
                <p className="text-sm text-slate-300/80">{idea.description}</p>
              </div>
              <Link
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 transition hover:text-indigo-200"
                href={idea.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore idea
                <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </section>

        <footer className="border-t border-white/10 pt-6 text-sm text-slate-400/80 sm:flex sm:items-center sm:justify-between">
          <p>Made with a quick hello and a smile.</p>
          <p className="mt-2 sm:mt-0">Take care of yourself today.</p>
        </footer>
      </main>
    </div>
  );
}
