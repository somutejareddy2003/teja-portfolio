import profile from "../assets/profile.png"

function Hero() {
  return (
    <section className="min-h-screen bg-[#07111f] text-white flex items-center relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* Left Content */}
        <div className="text-center md:text-left">

          <p className="text-orange-400 text-xl mb- font-medium">
            Hello.
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight text-white">
            I'm <span className="text-orange-400">Teja</span>
          </h1>

          <h2 className="text-xl sm:text-2xl md:text-4xl font-semibold mt-6 text-gray-200">
            Aspiring Software Developer
          </h2>

          <p className="mt-6 text-gray-300 leading-8 md:leading-9 max-w-md md:max-w-xl mx-auto md:mx-0">
            AIML graduate focused on software development,
            modern technologies, and building scalable digital
            experiences with clean and efficient solutions.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center md:justify-start">

            <a
              href="#projects"
              className="
                bg-orange-500/5
                border border-orange-400/30
                backdrop-blur-md
                hover:bg-orange-500/20
                px-6 py-3
                rounded-xl
                transition-all
                duration-300
                text-white
                shadow-lg
                shadow-orange-500/25
              "
            >
              View Projects
            </a>

            <a
              href="https://github.com/somutejareddy2003"
              target="_blank"
              rel="noopener noreferrer"
              className="
                border border-orange-400/20
                bg-orange-500/5
                backdrop-blur-md
                px-6 py-3
                rounded-xl
                hover:bg-orange-500/10
                transition-all
                duration-300
                text-white
                shadow-lg
                shadow-orange-500/25
              "
            >
              GitHub
            </a>

          </div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center mt-12 md:mt-0">

          {/* Main Ring Container */}
          <div
            className="
              relative
              w-[280px]
              h-[280px]
              sm:w-[320px]
              sm:h-[320px]
              md:w-[360px]
              md:h-[360px]
              rounded-full
              flex
              items-center
              justify-center
            "
          >

            {/* Outer Glow */}
            <div
              className="
                absolute
                inset-0
                rounded-full
                bg-orange-500/20
                blur-2xl
              "
            ></div>

            {/* Metallic Orange Ring */}
            <div
              className="
                absolute
                inset-0
                rounded-full
                bg-gradient-to-br
                from-[#ffb347]
                via-[#ff7b00]
                to-[#7a2e10]
                shadow-[0_0_45px_rgba(251,146,60,0.45)]
              "
            ></div>

            {/* Black Ring Gap */}
            <div
              className="
                absolute
                w-[230px]
                h-[230px]
                sm:w-[270px]
                sm:h-[270px]
                md:w-[300px]
                md:h-[300px]
                rounded-full
                bg-gradient-to-br
                from-[#070716]
                via-[#1b1820]
                to-[#1a1f2e]
                shadow-inner
              "
            ></div>

            {/* Image Container */}
            <div
              className="
                relative
                w-[210px]
                h-[210px]
                sm:w-[245px]
                sm:h-[245px]
                md:w-[270px]
                md:h-[270px]
                rounded-full
                overflow-hidden
                border border-orange-300/50
              "
            >

              <img
                src={profile}
                alt="Teja"
                className="
                  w-full
                  h-full
                  object-cover
                "
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero