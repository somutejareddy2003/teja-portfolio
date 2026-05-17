function Skills() {

  const skills = [
    "React.js",
    "JavaScript",
    "HTML",
    "CSS",
    "Python",
    "SQL",
    "Flask",
    "Git & GitHub",
  ]

  return (
    <section
      id="skills"
      className="bg-[#07111f] text-white py-28 px-6 relative overflow-hidden"
    >

      {/* Subtle Metallic Glow */}
      <div className="absolute bottom-0 right-[-100px] w-[300px] h-[300px] bg-orange-500/5 blur-[120px] rounded-full"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Heading */}
        <p className="text-slate-300 uppercase tracking-[4px] mb-4 font-medium">
          Skills
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
          Technologies & Tools
        </h2>

        <p className="text-slate-400 text-lg max-w-3xl leading-8 mb-12">
          Working with modern development tools and technologies
          focused on frontend development, software engineering,
          and scalable application building.
        </p>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {skills.map((skill) => (
            <div
              key={skill}
              className="
                bg-white/5
                border border-orange-400/10
                backdrop-blur-md
                rounded-2xl
                p-6
                text-center
                text-slate-200
                shadow-lg
                shadow-orange-500/10
                hover:border-orange-400/30
                hover:bg-orange-500/5
                transition-all
                duration-300
              "
            >
              {skill}
            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Skills