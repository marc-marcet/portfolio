import React, { useState } from "react";

export default function ProjectShowcase({ projects = sampleProjects }) {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + projects.length) % projects.length);
  const next = () => setIndex((i) => (i + 1) % projects.length);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">{projects[index].title}</h1>
          <div className="space-x-2">
            <button
              onClick={prev}
              className="px-3 py-1 bg-gray-800 rounded hover:bg-gray-700 transition-colors"
            >
              Prev
            </button>
            <button
              onClick={next}
              className="px-3 py-1 bg-gray-800 rounded hover:bg-gray-700 transition-colors"
            >
              Next
            </button>
          </div>
        </div>

        <div className="relative bg-black rounded-2xl overflow-hidden shadow-lg">
          <ProjectCard project={projects[index]} />
        </div>

        <div className="mt-4 flex justify-center items-center gap-3">
          <button
            onClick={prev}
            className="px-3 py-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
            aria-label="previous project"
          >
            ‹
          </button>

          <div className="flex gap-2">
            {projects.map((p, i) => (
              <button
                key={p.id}
                onClick={() => setIndex(i)}
                className={`w-2 h-2 rounded-full ${i === index ? 'bg-white' : 'bg-gray-600'}`}
                aria-label={`Go to project ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="px-3 py-2 bg-gray-800 rounded-full hover:bg-gray-700 transition-colors"
            aria-label="next project"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  const { imageDark, videoUrl, videoType = 'mp4', skills = [] } = project;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      <div className="md:col-span-2">
        <div className="relative rounded-xl overflow-hidden h-64 md:h-96 bg-black">
          {videoUrl ? (
            videoType === 'iframe' ? (
              <iframe
                src={videoUrl}
                title={project.title}
                className="w-full h-full rounded-lg"
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                controls
                playsInline
                className="w-full h-full object-cover rounded-lg bg-black"
              >
                <source src={videoUrl} />
                Your browser does not support the video tag.
              </video>
            )
          ) : (
            <img
              src={imageDark}
              alt={project.title}
              className="w-full h-full object-cover rounded-lg"
            />
          )}
        </div>
      </div>

      <aside className="md:col-span-1 flex flex-col gap-4">
        <div className="p-4 rounded-xl bg-gray-800/60 backdrop-blur-sm">
          <h4 className="text-sm font-medium">Skills</h4>
          <div className="mt-3 flex flex-wrap gap-3 py-1">
            {skills.length ? (
              skills.map((s, i) => (
                <div
                  key={i}
                  className="px-3 py-2 bg-gray-700 rounded-lg text-xs font-medium whitespace-nowrap hover:bg-gray-600 transition-colors"
                >
                  {s}
                </div>
              ))
            ) : (
              <div className="text-sm text-gray-400">No skills listed</div>
            )}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-gray-800/60">
          <h4 className="text-sm font-medium">Project info</h4>
          <div className="mt-2 text-sm text-gray-300">
            <p>Format: {videoUrl ? videoType : 'Image only'}</p>
            <p className="mt-1">Items: {skills.length}</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-gray-800/60 text-center">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="inline-block px-4 py-2 bg-white/8 rounded text-sm hover:bg-white/20 transition-colors"
          >
            View live
          </a>
        </div>
      </aside>
    </div>
  );
}

const sampleProjects = [
  {
    id: 'sample-1',
    title: 'Aurora Dashboard',
    imageDark:
      'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=a2f7f3b0d3e8df2aef0f5f1f1c0d6b6b',
    videoUrl: '',
    videoType: 'mp4',
    skills: ['React', 'TypeScript', 'Tailwind', 'WebSocket']
  },
  {
    id: 'sample-2',
    title: 'Product Hero',
    imageDark:
      'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=8b6f6f1c9f4f6f6b4b4b4b4b4b4b4b4b',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    videoType: 'mp4',
    skills: ['Three.js', 'Vite', 'GSAP']
  }
];
