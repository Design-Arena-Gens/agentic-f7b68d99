"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePoints } from './PointsProvider';
import { ProgressBar } from './ProgressBar';

export function Navbar() {
  const { points, goal } = usePoints();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-black/40 bg-black/20 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">
        <button aria-label="Toggle navigation" aria-expanded={open} aria-controls="nav-menu" onClick={() => setOpen(s => !s)} className="md:hidden p-2 rounded-md hover:bg-white/10 focus:bg-white/10">
          <span className="i-heroicons-bars-3 text-2xl" aria-hidden />
          <span className="sr-only">Menu</span>
        </button>
        <Link href="#" className="font-heading text-xl md:text-2xl font-extrabold tracking-tight">Umer<span className="text-primary">.</span></Link>
        <nav className="ml-auto hidden md:block" aria-label="Main Navigation">
          <ul className="flex items-center gap-6">
            <li><a className="hover:text-primary focus:text-primary" href="#projects">Projects</a></li>
            <li><a className="hover:text-primary focus:text-primary" href="#about">About</a></li>
            <li><a className="hover:text-primary focus:text-primary" href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
      <div className="px-4 pb-3 md:hidden" id="nav-menu" hidden={!open}>
        <div className="flex flex-col gap-2 p-3 rounded-lg bg-white/5 border border-white/10 mx-1">
          <a href="#projects" className="px-3 py-2 rounded-md hover:bg-white/10 focus:bg-white/10" onClick={() => setOpen(false)}>Projects</a>
          <a href="#about" className="px-3 py-2 rounded-md hover:bg-white/10 focus:bg-white/10" onClick={() => setOpen(false)}>About</a>
          <a href="#contact" className="px-3 py-2 rounded-md hover:bg-white/10 focus:bg-white/10" onClick={() => setOpen(false)}>Contact</a>
        </div>
      </div>
      <div className="px-4 pb-3">
        <ProgressBar value={points} max={goal} />
      </div>
    </header>
  );
}
