import { notFound } from "next/navigation";
import { projects } from "app/data/projects";
import { SHOW_PROJECTS } from "app/data/featureFlags";

export default function ProjectPage() {
  if (!SHOW_PROJECTS) notFound();

  return (
    <div className="pb-24">
      <section className="mx-auto max-w-[1080px] px-8 pt-8">
        <h1 className="max-w-3xl text-5xl font-medium tracking-tight md:text-6xl">Latest Projects</h1>
      </section>
      <section className="mx-auto mt-10 grid max-w-[1080px] gap-8 px-8 md:grid-cols-2">
        {projects.map((project) => (
          <a key={project.title} href={project.url} target="_blank" rel="noopener noreferrer" className="group">
            <img src={project.image} alt={project.title} className="h-[320px] w-full rounded-3xl object-cover" />
            <div className="mt-4 flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-medium">{project.title}</h2>
                <p className="mt-1 max-w-md text-sm text-neutral-500">{project.description}</p>
              </div>
              <span className="text-sm text-neutral-500">View Project ↗</span>
            </div>
          </a>
        ))}
      </section>
    </div>
  );
}
