import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-cyan-500/30 overflow-hidden font-sans">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-fuchsia-500/10 blur-[120px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05)_0%,transparent_70%)]" />
      </div>

      <main className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col items-center justify-center gap-12">
        <motion.header 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center space-y-2"
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter italic uppercase bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-transparent">
            Neon Rhythm
          </h1>
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-cyan-500/50" />
            <p className="text-cyan-400 font-mono text-sm uppercase tracking-[0.3em]">Arcade Experience</p>
            <span className="h-px w-12 bg-cyan-500/50" />
          </div>
        </motion.header>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-12 w-full max-w-6xl">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full flex justify-center"
          >
            <SnakeGame />
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="w-full lg:w-auto flex flex-col gap-6"
          >
            <MusicPlayer />
            
            {/* Stats/Info Card */}
            <div className="bg-zinc-900/30 backdrop-blur-md border border-white/5 rounded-3xl p-6 space-y-4">
              <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Global Leaderboard</h4>
              <div className="space-y-3">
                {[
                  { name: 'CYBER_PUNK', score: '12,450' },
                  { name: 'NEON_RUNNER', score: '10,200' },
                  { name: 'SYNTH_WAVE', score: '8,900' },
                ].map((entry, i) => (
                  <div key={i} className="flex justify-between items-center group">
                    <span className="text-sm font-mono text-zinc-400 group-hover:text-cyan-400 transition-colors">
                      {i + 1}. {entry.name}
                    </span>
                    <span className="text-sm font-bold text-white">{entry.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <footer className="mt-auto py-8 text-zinc-600 text-[10px] uppercase tracking-[0.5em] font-mono">
          © 2026 NEON RHYTHM ARCADE • ALL RIGHTS RESERVED
        </footer>
      </main>
    </div>
  );
}
