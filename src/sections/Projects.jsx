import { projects } from "../data/projects";

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-black/40">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-center text-3xl font-bold mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((p) => (
            <div
              key={p.id}
              className="group bg-gray-900/60 border border-white/10 p-6 rounded-2xl hover:shadow-lg hover:shadow-purple-500/10 transition"
            >
              <h3 className="text-xl font-semibold group-hover:text-purple-400">
                {p.title}
              </h3>

              <p className="text-gray-400 mt-3">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {p.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-xs bg-purple-600/20 text-purple-400 px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;