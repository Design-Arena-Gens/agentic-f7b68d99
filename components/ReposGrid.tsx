import { RepoCard, Repo } from './RepoCard';

const TARGETS = [
  'Umer1444/chatbot',
  'Umer-Portfolio',
  'Umer1444/Umer-Portfolio',
  'Umer1444/Bill',
  'Umer1444/Alumni_1',
  'Umer1444/FullStack',
  'Umer1444/Austism_Dataset',
  'Umer1444/Journal-App',
  'Umer1444/heart',
  'Umer1444/HI_AI',
  'Umer1444/docs'
];

async function fetchRepo(fullName: string): Promise<Repo | null> {
  const url = fullName.includes('/') ? `https://api.github.com/repos/${fullName}` : `https://api.github.com/users/Umer1444/repos`;
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const data = await res.json();
    if (Array.isArray(data)) {
      const found = data.find((r: any) => r.name.toLowerCase() === fullName.toLowerCase());
      if (!found) return null;
      return {
        full_name: found.full_name,
        description: found.description,
        html_url: found.html_url,
        stargazers_count: found.stargazers_count,
        language: found.language,
        topics: found.topics || []
      };
    } else {
      return {
        full_name: data.full_name,
        description: data.description,
        html_url: data.html_url,
        stargazers_count: data.stargazers_count,
        language: data.language,
        topics: data.topics || []
      };
    }
  } catch {
    return null;
  }
}

export async function ReposGrid() {
  const repos = await Promise.all(TARGETS.map(fetchRepo));
  const clean = repos.filter(Boolean) as Repo[];
  return (
    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {clean.map((repo) => (
        <RepoCard key={repo.full_name} repo={repo} />
      ))}
    </div>
  );
}
