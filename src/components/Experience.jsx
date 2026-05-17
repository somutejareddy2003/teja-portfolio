function Experience() {
  return (
    <section
      className="bg-[#07111f] text-white py-28 px-6 relative overflow-hidden"
    >

      {/* Metallic Glow */}
      <div className="absolute bottom-0 left-[-120px] w-[320px] h-[320px] bg-orange-500/5 blur-[140px] rounded-full"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Heading */}
        <p className="text-slate-300 uppercase tracking-[4px] mb-4 font-medium">
          Experience
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
          Professional Experience
        </h2>

        {/* Experience Card */}
        <div
          className="
            bg-white/5
            border border-orange-400/10
            backdrop-blur-md
            rounded-3xl
            p-10
            shadow-lg
            shadow-orange-500/10
          "
        >

          <p className="text-orange-200/80 mb-3 tracking-wide">
            Amazon • Contract Role • 2025
          </p>

          <h3 className="text-2xl font-semibold mb-6 text-white">
            ML Data Operations Associate
          </h3>

          <p className="text-slate-400 leading-9 text-lg">
            Contributed to process-driven data operations,
            validation workflows, and quality-focused tasks
            while maintaining operational accuracy and
            productivity standards in a fast-paced environment.
          </p>

        </div>

      </div>
    </section>
  )
}

export default Experience