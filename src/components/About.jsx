function About() {
  return (
    <section
      id="about"
      className="bg-[#07111f] text-white py-28 px-6 relative overflow-hidden"
    >

      {/* Subtle Metallic Glow */}
      <div className="absolute top-0 left-[-100px] w-[300px] h-[300px] bg-orange-500/5 blur-[120px] rounded-full"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        <p className="text-slate-300 uppercase tracking-[4px] mb-4 font-medium">
          About
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-10 leading-tight text-white">
          Building modern applications with
          clean and scalable solutions.
        </h2>

        <div
          className="
            bg-white/5
            border border-orange-400/10
            backdrop-blur-md
            rounded-3xl
            p-8 md:p-12
            shadow-lg
            shadow-orange-500/10
          "
        >

          <p className="text-slate-200 text-lg leading-9">
            I am Somu Venkata Teja Reddy, an AIML graduate
            with an interest in software development,
            modern web technologies, and building
            user-focused applications.
          </p>

          <p className="text-slate-400 text-lg leading-9 mt-6">
            Currently exploring React.js, JavaScript,
            frontend engineering, and scalable application
            development while continuously improving my
            technical and problem-solving skills.
          </p>

        </div>

      </div>
    </section>
  )
}

export default About