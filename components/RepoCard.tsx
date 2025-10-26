"use client";
import Image from 'next/image';
import { motion } from 'framer-motion';
import { usePoints } from './PointsProvider';

export interface Repo {
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  topics?: string[];
}

export function RepoCard({ repo }: { repo: Repo }) {
  const { addPoints } = usePoints();

  const onView = () => addPoints(10, `Viewed ${repo.full_name}`);
  const onDownload = () => addPoints(25, `Downloaded ${repo.full_name}`);

  return (
    <motion.article
      whileHover={{ y: -6 }}
      whileTap={{ scale: 0.98 }}
      className="group rounded-2xl border border-white/10 bg-white/5 p-4 md:p-5 backdrop-blur hover:border-primary/40 focus-within:border-primary/60"
      onMouseEnter={onView}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-heading text-lg md:text-xl font-bold leading-snug">
          <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="hover:text-primary focus:text-primary">
            {repo.full_name}
          </a>
        </h3>
        <span className="text-xs text-white/60">⭐ {repo.stargazers_count}</span>
      </div>
      {repo.description && (
        <p className="mt-2 text-sm text-white/80 line-clamp-3">{repo.description}</p>
      )}
      <div className="mt-4 flex flex-wrap gap-2">
        {repo.language && (
          <span className="text-xs px-2 py-1 rounded-full bg-primary/20 border border-primary/30">{repo.language}</span>
        )}
        {repo.topics?.slice(0, 4).map(t => (
          <span key={t} className="text-xs px-2 py-1 rounded-full bg-white/10 border border-white/20">{t}</span>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap gap-3">
        <a
          className="inline-flex items-center gap-2 rounded-lg bg-primary text-black font-semibold px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/80"
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => addPoints(15, `Visited ${repo.full_name}`)}
          aria-label={`Open ${repo.full_name} on GitHub`}
        >
          View Repo
        </a>
        <a
          className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 px-4 py-2"
          href={`${repo.html_url}/archive/refs/heads/main.zip`}
          onClick={onDownload}
          aria-label={`Download ${repo.full_name} as zip`}
        >
          Download ZIP
        </a>
        <Image
          className="rounded-lg border border-white/10 group-hover:border-primary/40"
          src={`https://opengraph.githubassets.com/1/${repo.full_name}`}
          alt="OpenGraph preview"
          width={1200}
          height={630}
        />
      </div>
    </motion.article>
  );
}
