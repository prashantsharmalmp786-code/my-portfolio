export default function Skills() {
  const skillGroups = [
    {
      title: "Core Technologies",
      skills: ["Python", "JavaScript", "HTML5", "CSS3", "SQL"]
    },
    {
      title: "Web Development",
      skills: ["React.js", "Next.js", "Tailwind CSS", "Node.js", "Django"]
    },
    {
      title: "Tools & Soft Skills",
      skills: ["Git & GitHub", "VS Code", "Fast Learner", "Dependable Team Player", "Takes Initiative"]
    }
  ];

  return (
    <section className="relative z-20 bg-[#050505] py-24 px-6 md:px-12 lg:px-24">
      {/* Blend background from canvas */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-16">Skills & Tools</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillGroups.map((group, idx) => (
            <div key={idx} className="glass p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-xl text-white font-semibold mb-6 pb-4 border-b border-white/10">{group.title}</h3>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill, i) => (
                  <span key={i} className="px-4 py-2 bg-white/5 hover:bg-white/10 transition border border-white/10 rounded-full text-white/80 text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
