export default function Experience() {
  return (
    <section className="bg-neutral-900 py-16 text-white" id="experience">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <h3 className="mb-8 text-center text-2xl font-extrabold">
          My <span className="font-black">Experience</span>
        </h3>

        <div className="space-y-10 text-sm leading-6">
          {[
            {
              company: "Fara Ofogh Company",
              role: "Frontend Developer",
              date: "Apr 2025 – Present",
              projects: [
                {
                  items: 
[
  "Designed and implemented a Turborepo monorepo for 3 applications built with React, TypeScript, Vite, and MUI, with approximately 20 internal packages and a feature-based architecture.",
  "Improved Lighthouse Performance scores from approximately 50–60 to 95–100 through lazy loading, tree shaking, and Gzip compression.",
  "Developed real-time GIS features for a logistics and fleet management platform using MapLibre and SignalR, including vehicle location visualization, live tracking, and geospatial analysis.",
  "Implemented GitLab CI pipelines, multi-stage Docker builds, and independent versioning for all 3 applications.",
  "Built over 100 reusable components, a custom data table, and shared infrastructure for CRUD pages; developed analytical charts using Apache ECharts.",
  "Developed unit and integration tests with Vitest and React Testing Library, and end-to-end tests with Playwright."

                  ],
                },
              ],
            },
            {
              company: "Dubz Startup Company",
              role: "Frontend Developer",
              date: "Jul 2024 – Mar 2025",
              projects: [
                {
                  items: [
                    "Built a real estate listing management system and admin dashboard serving 1,000+ users (managers and agents).",
                    "Built 10+ complex forms with React Hook Form and Zod, using schema-based validation to reduce input errors and raise form completion rate by 60%.",
                    "Developed an installable PWA with offline caching, cutting initial bundle size by 60% through lazy loading and code splitting.",
                  ],
                },
              ],
            },
            {
              company: "Manzoomeh Negaran Holding",
              role: "Frontend Developer",
              date: "Sep 2023 – Mar 2024",
              projects: [
                {
                  items: [
                    "Developed accounting and task management modules for a B2B ERP used by 2,000+ users across multiple companies.",
                    "Delivered an IoT product catalog and a UAE aviation products platform from Figma designs, with semantic HTML and SEO-optimized pages (Lighthouse SEO 98/100).",
                    "Built a VS Code snippets extension for the internal component library, cutting repetitive component boilerplate for 15+ developers.",
                    "Trained 15 frontend developers across 3 subsidiary companies on Tailwind CSS, standardizing styling across their products",
                  ],
                },
              ],
            },
          ].map((exp, i) => (
            <article
              key={i}
              className="rounded-xl border-2 border-white/15 bg-white/5 p-5">
              <div className="flex flex-wrap gap-1 items-start justify-between">
                <div>
                  <h4 className="text-lg font-extrabold">{exp.company}</h4>
                  <div className="mt-0.5 text-sm text-neutral-300">
                    {exp.role}
                  </div>
                </div>
                <div className="text-sm text-neutral-300">{exp.date}</div>
              </div>

              <div className="my-3 h-px w-full bg-white/20" />

              {exp.projects.map((project, j) => (
                <div key={j} className="space-y-2">
                  <ul className="list-disc space-y-1 pl-5 text-neutral-200">
                    {project.items.map((item, k) => (
                      <li key={k}>{item}</li>
                    ))}
                  </ul>
                  {j < exp.projects.length - 1 && (
                    <div className="my-3 h-px w-full" />
                  )}
                </div>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
