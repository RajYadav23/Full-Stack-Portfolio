import { Github, ExternalLink } from 'lucide-react'

const projects = [
  
  {
    number: '01',
    title: 'Full Stack Developer Portfolio',
    description:
      'Modern responsive portfolio built with Next.js and Tailwind CSS showcasing projects, skills, and resume. Includes animations, dark mode, optimized performance, and professional UI/UX.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/RajYadav23/Full-Stack-Portfolio',
    demo: 'https://full-stack-portfolio1.vercel.app/',
    date: '2026',
  },

  {
    number: '02',
    title: 'Fitness Tracker Web App',
    description:
      'Responsive fitness tracking platform that monitors daily workouts, calorie intake, and health statistics. Built with clean UI and interactive dashboard to improve user engagement.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/RajYadav23/Fitness-Tracker-Web-App',
    demo: 'https://fitnessgym.dawidolko.pl/',
    date: '2025',
  },
  {
    number: '03',
    title: 'LoanAI – AI Personal Loan Advisor',
    description:
      'An AI-powered web application that provides personalized loan recommendations using Google Gemini AI. Features include smart advice generation, voice input, dynamic UI, dark mode, and financial insights based on user credit profile.',
    tech: ['React', 'JavaScript', 'Gemini API', 'Tailwind CSS'],
    github: 'https://github.com/RajYadav23/AI-Personal-Loan-Advisor/', // update later
    demo: 'https://rajyadav23.github.io/AI-Personal-Loan-Advisor/',
    date: '2025',
  },
  {
    number: '04',
    title: 'Browser History Manager',
    description:
      'Desktop application that simulates browser navigation using Stack and Doubly Linked List. Implements efficient forward/backward traversal and demonstrates strong Data Structures and Java Swing GUI concepts.',
    tech: ['Java', 'Data Structures', 'Swing'],
    github: 'https://github.com/RajYadav23/Browser-History-Manager',
    demo: 'https://rajyadav23.github.io/Browser-History-Manager/',
    date: '2024',
  },
  
  
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Real-world applications showcasing full-stack development, AI integration, and problem-solving skills
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.number}
              className="glass rounded-2xl p-8 hover:border-cyber-cyan hover:shadow-xl hover:shadow-cyber-cyan/10 transition-all duration-300 hover:-translate-y-2 group reveal relative overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-cyan to-cyber-green scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="font-mono text-cyber-purple font-bold mb-4">
                PROJECT {project.number}
              </div>

              <div className="text-sm text-gray-500 mb-2">{project.date}</div>

              <h3 className="font-display text-2xl font-bold text-white mb-4 group-hover:text-cyber-cyan transition-colors">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-cyber-purple/10 border border-cyber-purple/30 rounded-md text-cyber-purple text-sm font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 glass rounded-lg text-gray-200 font-medium hover:border-cyber-cyan hover:text-cyber-cyan transition-all duration-200"
                >
                  <Github size={18} />
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-cyber-cyan to-cyber-green text-cyber-black font-semibold rounded-lg hover:shadow-lg hover:shadow-cyber-cyan/50 transition-all duration-200"
                >
                  <ExternalLink size={18} />
                  Live Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
