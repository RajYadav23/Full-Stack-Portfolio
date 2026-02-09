'use client'

import { useEffect } from 'react'
import { Code2, Brain, Zap, Rocket } from 'lucide-react'

const learningPoints = [
  {
    icon: Code2,
    text: 'Building full-stack MERN applications using React, Next.js, Node.js, Express, and MongoDB',
  },
  {
    icon: Brain,
    text: 'Practicing Data Structures & Algorithms regularly on LeetCode and Codeforces',
  },
  {
    icon: Zap,
    text: 'Exploring AI integrations, automation tools, and intelligent assistants for real-world applications',
  },
  {
    icon: Rocket,
    text: 'Creating scalable, responsive, and user-friendly web applications for practical projects',
  },
]

export default function CyberLearning() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal')

    const revealOnScroll = () => {
      const windowHeight = window.innerHeight
      revealElements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top
        if (elementTop < windowHeight - 100) {
          el.classList.add('active')
        }
      })
    }

    window.addEventListener('scroll', revealOnScroll)
    revealOnScroll() // initial check

    return () => window.removeEventListener('scroll', revealOnScroll)
  }, [])

  return (
    <section id="learning" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">

        {/* Section Header */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-10 text-center font-display reveal">
          Active Learning Path
        </h2>

        {/* Learning Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {learningPoints.map((item, i) => {
            const Icon = item.icon
            return (
              <div
                key={i}
                className="glass rounded-2xl p-6 flex gap-4 items-start hover:border-cyber-cyan hover:shadow-lg hover:shadow-cyber-cyan/20 transition-all duration-300 reveal"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="p-3 rounded-lg border border-cyber-green/30 bg-cyber-green/10 flex-shrink-0">
                  <Icon className="w-6 h-6 text-cyber-green" />
                </div>
                <p className="text-gray-300">{item.text}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
