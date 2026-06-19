export default function Projects() {
  const projects = [
    { 
      title: "Interactive Developer Portfolio", 
      category: "Frontend Web Dev", 
      year: "2024",
      description: "A premium Awwwards-style portfolio featuring high-performance HTML5 canvas animations and scrollytelling. (This very website!)",
      achievements: ["Built scroll-linked image sequence", "Utilized Framer Motion for parallax text animations", "Implemented fully responsive glassmorphism UI"],
      tools: ["Next.js", "React", "Tailwind CSS", "Framer Motion"]
    },
    { 
      title: "More Projects Coming Soon...", 
      category: "In Progress", 
      year: "2024",
      description: "I am actively building new applications using Python and Web Development to solve real-world problems. Check back later to see my latest work!",
      achievements: ["Currently exploring backend architectures", "Practicing logical problem-solving daily"],
      tools: ["Python", "Web Development"]
    }
  ];

  return (
    <section className="relative z-20 bg-[#050505] pt-12 pb-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">Case Studies</h2>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mb-8">
            Applying my learning in Python and Web Development into practical applications. Here is my recent work.
          </p>
          <div className="h-px w-full bg-white/10" />
        </div>
        
        <div className="flex flex-col gap-12">
          {projects.map((project, idx) => (
            <div key={idx} className="glass p-8 md:p-12 rounded-3xl group relative overflow-hidden flex flex-col md:flex-row gap-8 items-start">
              <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex-1 relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <span className="px-4 py-1.5 rounded-full border border-white/20 text-xs text-white/70 uppercase tracking-wider backdrop-blur-md font-medium">
                    {project.category}
                  </span>
                  <span className="text-white/40 font-mono text-sm">{project.year}</span>
                </div>
                
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/50 transition-all duration-300">{project.title}</h3>
                <p className="text-white/70 text-lg mb-6 leading-relaxed">{project.description}</p>
                
                <h4 className="text-white/90 font-semibold mb-3">Key Highlights:</h4>
                <ul className="list-disc list-inside text-white/60 mb-8 space-y-2">
                  {project.achievements.map((ach, i) => (
                    <li key={i}>{ach}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool, i) => (
                    <span key={i} className="px-3 py-1 bg-white/10 rounded-md text-sm text-white/80">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
