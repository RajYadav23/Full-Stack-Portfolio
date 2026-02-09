export default function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12 reveal">
          <span className="inline-block px-4 py-2 glass rounded-full text-cyber-purple text-sm font-semibold uppercase tracking-wider mb-4">
            About Me
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Building Scalable Solutions Through Code
          </h2>
        </div>

        {/* Content */}
        <div className="glass rounded-2xl p-8 md:p-12 reveal">
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              I am a{" "}
              <span className="text-cyber-green font-semibold">
                B.Tech Computer Science student and MERN Stack Developer
              </span>{" "}
              with a strong foundation in full-stack web development, problem-solving,
              and modern software engineering practices. I enjoy transforming ideas
              into real-world applications that are scalable, efficient, and
              user-friendly.
            </p>

            <p>
              My expertise includes building dynamic and responsive applications using{" "}
              <span className="text-cyber-cyan font-semibold">
                React, Next.js, Node.js, Express, and MongoDB
              </span>. I actively work on hands-on projects involving AI integrations,
              web scraping, automation tools, and intelligent assistants that solve
              practical problems and enhance user experience.
            </p>

            <p>
              My goal is to grow as a{" "}
              <span className="text-cyber-green font-semibold">
                Full Stack Developer
              </span>{" "}
              and contribute to impactful products by combining clean code, modern design,
              and smart technology. I believe in continuous learning, building real-world
              projects, and staying updated with the latest advancements in web development
              and artificial intelligence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
