function Contact() {
  return (
    <section
      id="contact"
      className="bg-[#07111f] text-white py-28 px-6 relative overflow-hidden"
    >

      {/* Metallic Glow */}
      <div className="absolute top-0 right-[-120px] w-[320px] h-[320px] bg-orange-500/5 blur-[140px] rounded-full"></div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Heading */}
        <p className="text-slate-300 uppercase tracking-[4px] mb-4 font-medium">
          Contact
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
          Let's Build Something Together
        </h2>

        {/* Contact Card */}
        <div
          className="
            bg-white/5
            border border-orange-400/10
            backdrop-blur-md
            rounded-3xl
            p-10
            shadow-lg
            shadow-orange-500/10
            space-y-2
          "
        >

          {/* Phone */}
          <p className="text-orange-200/80 text-lg pt-2 tracking-wide">
            Phone
          </p>

          <p className="text-slate-300 text-lg">
            +91 75691 17667
          </p>

          {/* Email */}
          <p className="text-orange-200/80 text-lg pt-4 tracking-wide">
            Email
          </p>

          <a
            href="mailto:somutejareddy2003@gmail.com"
            className="text-slate-300 text-lg hover:text-orange-300 transition"
          >
            somutejareddy2003@gmail.com
          </a>

          {/* GitHub */}
          <p className="text-orange-200/80 text-lg pt-4 tracking-wide">
            GitHub
          </p>

          <a
            href="https://github.com/somutejareddy2003"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 text-lg hover:text-orange-300 transition"
          >
            github.com/somutejareddy2003
          </a>

          {/* LinkedIn */}
          <p className="text-orange-200/80 text-lg pt-4 tracking-wide">
            LinkedIn
          </p>

          <a
            href="https://www.linkedin.com/in/teja-reddy-70a675246"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 text-lg hover:text-orange-300 transition"
          >
            linkedin.com/in/teja-reddy-70a675246
          </a>

        </div>

      </div>
    </section>
  )
}

export default Contact