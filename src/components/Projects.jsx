function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#07111f] text-white py-28 px-6 relative overflow-hidden"
    >

      {/* Metallic Glow */}
      <div className="absolute top-0 right-[-120px] w-[350px] h-[350px] bg-orange-500/5 blur-[140px] rounded-full"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Heading */}
        <p className="text-slate-300 uppercase tracking-[4px] mb-4 font-medium">
          Projects
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
          Selected Work
        </h2>

        {/* Project Card */}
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

          <p className="text-orange-200/80 mb-4 tracking-wide">
            Machine Learning • Flask • Python
          </p>

          <h3 className="text-3xl font-semibold mb-6 text-white">
            Stock Market Price Prediction
          </h3>

          <p className="text-slate-400 leading-9 text-lg">
            Developed a machine learning-based web application
            for stock market prediction using ARIMA, LSTM+GRU,
            and Linear Regression models. Integrated real-time
            stock market data, sentiment analysis, and
            performance visualization using Flask and Python.
          </p>

        </div>

      </div>
    </section>
  )
}

export default Projects