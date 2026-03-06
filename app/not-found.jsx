"use client";

import { useEffect, useState, useCallback } from "react";
import { ArrowLeft, Home, RefreshCw } from "lucide-react";
import Link from "next/link";

import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

function MiniCatchGame() {
  const [playerX, setPlayerX] = useState(50); // 0–100 (%)
  const [signalX, setSignalX] = useState(30);
  const [signalY, setSignalY] = useState(0); // 0–100 (%)
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  // Move player with keyboard
  const handleKeyDown = useCallback(
    (e) => {
      if (!isRunning) return;
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
        setPlayerX((prev) => Math.max(0, prev - 8));
      } else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
        setPlayerX((prev) => Math.min(100, prev + 8));
      }
    },
    [isRunning]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Game loop – falling signal
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSignalY((prevY) => {
        const nextY = prevY + 4;

        // Reached bottom area
        if (nextY >= 90) {
          setSignalY(0);
          setSignalX(Math.random() * 80 + 10); // 10–90%

          // Check collision with player
          setScore((prevScore) => {
            const distance = Math.abs(playerX - signalX);
            if (distance <= 10) {
              // caught
              return prevScore + 1;
            } else {
              // missed
              setMisses((m) => m + 1);
              return prevScore;
            }
          });

          return 0;
        }

        return nextY;
      });
    }, 80); // lower = faster

    return () => clearInterval(interval);
  }, [playerX, signalX, isRunning]);

  const moveLeft = () => {
    if (!isRunning) return;
    setPlayerX((prev) => Math.max(0, prev - 8));
  };

  const moveRight = () => {
    if (!isRunning) return;
    setPlayerX((prev) => Math.min(100, prev + 8));
  };

  const resetGame = () => {
    setScore(0);
    setMisses(0);
    setPlayerX(50);
    setSignalX(30);
    setSignalY(0);
    setIsRunning(true);
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Stats */}
      <div className="flex items-center justify-between text-[11px] mb-2 text-slate-300">
        <div className="flex gap-3">
          <span>
            Score:{" "}
            <span className="text-emerald-300 font-semibold">{score}</span>
          </span>
          <span>
            Misses:{" "}
            <span className="text-rose-300 font-semibold">{misses}</span>
          </span>
        </div>
        <button
          onClick={() => setIsRunning((p) => !p)}
          className="px-2 py-1 rounded-full border border-slate-700 text-[10px] hover:bg-slate-800/70"
        >
          {isRunning ? "Pause" : "Resume"}
        </button>
      </div>

      {/* Game Area */}
      <div className="relative h-64 rounded-2xl border border-slate-800 bg-linear-to-b from-slate-900 via-slate-950 to-black overflow-hidden shadow-[0_0_40px_rgba(16,185,129,0.2)]">
        {/* Background grid-ish glow */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute -inset-20 bg-[radial-gradient(circle_at_top,rgba(45,212,191,0.35),transparent_60%)]" />
        </div>

        {/* Falling signal */}
        <div
          className="absolute w-6 h-6 -translate-x-1/2 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.9)] border border-emerald-300/70 flex items-center justify-center text-[10px] text-slate-900 font-bold"
          style={{
            left: `${signalX}%`,
            top: `${signalY}%`,
          }}
        >
          IC
        </div>

        {/* Player block */}
        <div
          className="absolute bottom-4 w-14 h-3 -translate-x-1/2 rounded-full bg-linear-to-r from-emerald-500 to-cyan-400 shadow-[0_0_24px_rgba(16,185,129,0.8)]"
          style={{ left: `${playerX}%` }}
        />

        {/* Ground line */}
        <div className="absolute bottom-2 left-4 right-4 h-px bg-linear-to-r from-transparent via-slate-500 to-transparent opacity-70" />
      </div>

      {/* Controls */}
      <div className="mt-3 flex items-center justify-between gap-3 text-[11px] text-slate-400">
        <div className="hidden sm:block">
          Use <span className="text-slate-200">← / →</span> or{" "}
          <span className="text-slate-200">A / D</span> keys to move and catch
          the glowing signal.
        </div>
        <div className="flex sm:hidden">
          <span>Tap buttons to move the block.</span>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-3">
        <button
          onClick={moveLeft}
          className="flex-1 flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/80 py-2 text-xs hover:bg-slate-800/80"
        >
          ← Left
        </button>
        <button
          onClick={resetGame}
          className="flex items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300 hover:bg-emerald-500/20"
        >
          <RefreshCw className="h-3.5 w-3.5 mr-1" />
          Reset
        </button>
        <button
          onClick={moveRight}
          className="flex-1 flex items-center justify-center rounded-xl border border-slate-700 bg-slate-900/80 py-2 text-xs hover:bg-slate-800/80"
        >
          Right →
        </button>
      </div>
    </div>
  );
}

export default function NotFound() {
  const { role, loading } = useAuth();
  const router = useRouter();

  if (loading) return null;
  const getDashboardPath = () => {
    if (role === "admin") return "/admin";

    if (role === "Investor") return "/Investor";

    if (role === "Entrepreneur") return "/Entrepreneur";

    if (role === "Banker") return "/Banker";

    if (role === "Business Advisor") return "/BusinessAdvisor";

    return "/";
  };
  const dashboard = getDashboardPath();
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 px-4">
      <div className="max-w-5xl w-full flex flex-col lg:flex-row items-center gap-10">
        {/* Left: Text */}
        <div className="w-full lg:w-1/2 space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            404 · Connection to this page lost
          </div>

          <div>
            <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-2">
              Oops, this route isn&apos;t{" "}
              <span className="text-emerald-400">investable</span>.
            </h1>
            <p className="text-sm text-slate-400 max-w-md">
              The page you&apos;re looking for doesn&apos;t exist or has been
              moved. While our system reconnects, you can play a quick mini-game
              below.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 text-slate-950 px-4 py-2 font-medium shadow-lg shadow-emerald-500/25 hover:bg-emerald-400"
            >
              <Home className="h-4 w-4" />
              Back to Home
            </Link>
            <Link
              href={dashboard}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-slate-200 hover:bg-slate-800"
            >
              <ArrowLeft className="h-4 w-4" />
              Go to Dashboard
            </Link>
          </div>

          <p className="text-[11px] text-slate-500">
            Pro tip: Make sure the URL is correct, or navigate using the main
            menu instead of direct links.
          </p>
        </div>

        {/* Right: Game */}
        <div className="w-full lg:w-1/2">
          <MiniCatchGame />
        </div>
      </div>
    </div>
  );
}
