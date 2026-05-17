function Navbar() {
  return (
    <nav
      className="
        fixed
        top-0
        w-full
        z-5
        bg-black/30
        backdrop-blur-xl
        border-b border-white/10
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-8
          py-5
          flex
          justify-between
          items-center
        "
      >

        {/* Logo */}
        <h1
          className="
            text-2xl
            md:text-3xl
            font-bold
            tracking-wide
            text-white
          "
        >
          Teja
          <span className="text-orange-400">.</span>
        </h1>

        {/* Nav Links */}
        <div
          className="
            hidden
            md:flex
            items-center
            gap-10
            text-slate-300
            text-sm
            uppercase
            tracking-[2px]
          "
        >
          <a
            href="#about"
            className="
              hover:text-white
              transition-all
              duration-300
            "
          >
            About
          </a>

          <a
            href="#skills"
            className="
              hover:text-white
              transition-all
              duration-300
            "
          >
            Skills
          </a>

          <a
            href="#projects"
            className="
              hover:text-white
              transition-all
              duration-300
            "
          >
            Projects
          </a>

          <a
            href="#contact"
            className="
              hover:text-white
              transition-all
              duration-300
            "
          >
            Contact
          </a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar