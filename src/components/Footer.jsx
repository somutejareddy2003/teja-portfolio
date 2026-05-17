function Footer() {
  return (
    <footer
      className="
        bg-[#07111f]
        text-white
        py-10
        px-6
        border-t border-orange-400/10
      "
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left Side */}
        <p className="text-slate-400 text-sm">
          © 2026 Teja Portfolio. All rights reserved.
        </p>

        {/* Links */}
        <div className="flex items-center gap-6 text-slate-400">

          <a
            href="https://github.com/somutejareddy2003"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-200 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/teja-reddy-70a675246/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-orange-200 transition"
          >
            LinkedIn
          </a>

          <a
            href="mailto:somutejareddy2003@gmail.com"
            className="hover:text-orange-200 transition"
          >
            Email
          </a>

        </div>

      </div>
    </footer>
  )
}

export default Footer