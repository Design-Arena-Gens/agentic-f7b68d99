import { ParallaxHero } from '@/components/ParallaxHero';
import { ReposGrid } from '@/components/ReposGrid';

export default function Page() {
  return (
    <div>
      <ParallaxHero />
      <section id="projects" className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="font-heading text-3xl md:text-4xl font-extrabold">Projects</h2>
        <p className="mt-2 text-white/80 max-w-2xl">A curated selection of GitHub repositories with key details. Interact to earn points.</p>
        <ReposGrid />
      </section>
      <section id="about" className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="font-heading text-3xl md:text-4xl font-extrabold">About</h2>
        <p className="mt-2 text-white/80 max-w-3xl">I am Umer, a developer passionate about building delightful user experiences, data-driven applications, and scalable systems. This portfolio uses a point system to make exploration more engaging.</p>
      </section>
      <section id="contact" className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="font-heading text-3xl md:text-4xl font-extrabold">Contact</h2>
        <p className="mt-2 text-white/80">Send a message and earn points.</p>
        {/* Contact form rendered on dynamic route to keep this as RSC */}
        <iframe title="Contact form" src="/contact" className="w-full h-[520px] mt-6 rounded-xl border border-white/10 bg-white/5"></iframe>
      </section>
    </div>
  );
}
