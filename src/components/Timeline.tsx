export default function Timeline() {
  const experiences = [
    {
      role: "BCA Student",
      company: "Galgotias University",
      period: "2024 - 2027",
      description: "Currently in my 4th semester. Focusing on fundamental computer science concepts, programming logic, and software engineering principles.",
      highlight: false
    },
    {
      role: "Self-Taught Developer",
      company: "Python & Web Dev",
      period: "Present",
      description: "Actively upskilling in building responsive web applications and backend systems. Focusing on hands-on, problem-solving projects.",
      highlight: false
    },
    {
      role: "IT Intern / Junior Developer",
      company: "Seeking Opportunities",
      period: "Available Now",
      description: "Looking for an internship to contribute, learn fast, and grow alongside a great team. Ready to add value from day one.",
      highlight: true
    }
  ];

  return (
    <section className="relative z-20 bg-[#050505] py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-16">Timeline & Experience</h2>
        
        <div className="relative border-l border-white/20 pl-8 ml-4 md:ml-0 space-y-16">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline dot */}
              <div className={`absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-[#050505] transition-colors duration-300 ${exp.highlight ? 'bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]' : 'bg-white/40 group-hover:bg-white/80'}`} />
              
              <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 mb-3">
                <h3 className="text-2xl md:text-3xl font-bold text-white">{exp.role}</h3>
                <span className="text-white/50 font-mono text-sm">{exp.period}</span>
              </div>
              <h4 className={`text-lg font-medium mb-4 ${exp.highlight ? 'text-white' : 'text-white/70'}`}>
                {exp.company}
              </h4>
              <p className="text-white/60 leading-relaxed max-w-2xl">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
