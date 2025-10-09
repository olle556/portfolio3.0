"use client"

import { useState, useEffect } from "react"
import { ProjectModal } from "@/components/project-modal"

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const projects = [
    {
      id: 'contentpulse',
      title: 'ContentPulse',
      description: 'An AI-powered content automation platform created by me and my co-founder Jesper Mollbrant. ContentPulse helps businesses automate their content strategy by generating, scheduling, and managing content with powerful AI tools. Features include brand identity integration, smart scheduling, and content source monitoring.',
      images: [
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xq0dTosLNiDzE9Kwx0yX5vcgz1Gec1.png',
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-UNLuFPbi7C7WWQf05Cj8z666N8pOJV.png'
      ],
      link: 'https://www.contentpulse.app/'
    },
    {
      id: 'portfolio',
      title: 'This Website',
      description: 'A modern portfolio website built with Next.js, TailwindCSS and Firestore. Features responsive design, smooth animations, and a clean minimalist aesthetic that showcases my work and projects.',
      images: [
        'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-PfyHQ3d0omB1DcoT9evM8hEx860i16.jpeg'
      ],
      link: '#'
    }
  ]

  const handleProjectClick = (project) => {
    setSelectedProject(project)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedProject(null)
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-gray-100">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isScrolled ? "px-4 py-4" : "px-0 py-0"
        }`}
      >
        <div
          className={`transition-all duration-500 ease-in-out ${
            isScrolled
              ? "max-w-2xl mx-auto bg-white/90 backdrop-blur-md rounded-full px-6 py-3 shadow-lg"
              : "w-full bg-black/80 backdrop-blur-md px-8 py-4"
          }`}
        >
          <div className="flex items-center justify-between">
            <div
              className={`font-light tracking-wide transition-colors duration-300 ${
                isScrolled ? "text-black text-sm" : "text-white text-base"
              }`}
            >
              OLLE EVERTSSON
            </div>

            <nav
              className={`flex items-center transition-all duration-500 ${
                isScrolled ? "space-x-4 text-sm" : "space-x-8 text-base"
              }`}
            >
              <a
                href="#"
                className={`transition-colors duration-300 hover:opacity-70 ${
                  isScrolled ? "text-black" : "text-white"
                }`}
              >
                Main
              </a>
              <a
                href="#projects"
                className={`transition-colors duration-300 hover:opacity-70 ${
                  isScrolled ? "text-black" : "text-white"
                }`}
              >
                Projects
              </a>
              <a
                href="#"
                className={`transition-colors duration-300 hover:opacity-70 ${
                  isScrolled ? "text-black" : "text-white"
                }`}
              >
                Posts
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center">
          <h1 className="text-8xl font-light text-black tracking-wider">Olle Evertsson</h1>
        </section>

        {/* About Me Section */}
        <section className="px-8 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-light text-gray-900 mb-8">About Me</h2>
            <div className="space-y-4 text-lg text-gray-600">
              <p><strong>Olle Evertsson</strong></p>
              <p>Sweden</p>
              <p>Content Creator / Coder</p>
              <p>Tech Enthusiast</p>
              <p className="mt-8 text-xl">I make videos on youtube/tiktok about AI, coding and tech in general</p>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="px-8 py-20 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-light text-gray-900 mb-8">Education</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Chalmers MSc */}
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mb-6">
                  <div className="text-2xl font-bold text-gray-600">C</div>
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">MSc in Entrepreneurship and Business Design</h3>
                <p className="text-gray-600 font-medium mb-2">Chalmers University of Technology</p>
                <p className="text-gray-500">2023 - Ongoing</p>
              </div>

              {/* Chalmers Bachelor */}
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mb-6">
                  <div className="text-2xl font-bold text-gray-600">C</div>
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">Bachelor's in Design and Product Development</h3>
                <p className="text-gray-600 font-medium mb-2">Chalmers University of Technology</p>
                <p className="text-gray-500">2019 - 2022</p>
              </div>

              {/* Berkeley Certificate */}
              <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="w-16 h-16 bg-gray-100 rounded-xl flex items-center justify-center mb-6">
                  <div className="text-2xl font-bold text-gray-600">B</div>
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">ICM Certificate Program 2024</h3>
                <p className="text-gray-600 font-medium mb-2">University of California, Berkeley</p>
                <p className="text-gray-500">Strategic Innovation Management in the Knowledge Economy</p>
                <p className="text-gray-400 text-sm mt-2">2024</p>
              </div>
            </div>
          </div>
        </section>

        {/* Project Grid */}
        <section id="projects" className="px-8 py-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-light text-gray-900 mb-12 text-center">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((project) => (
                <div 
                  key={project.id}
                  className="group cursor-pointer"
                  onClick={() => handleProjectClick(project)}
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-square bg-black">
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/80 transition-all duration-500 flex items-center justify-center">
                      <span className="text-white text-4xl font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        {project.title}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-xl font-light mt-4 text-gray-600">{project.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* Project Modal */}
      <ProjectModal 
        project={selectedProject} 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
      />

      <footer className="bg-blue-600 text-white px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Brand and Contact */}
            <div>
              <h2 className="text-2xl font-light mb-2">OLLE EVERTSSON</h2>
              <p className="text-sm mb-8 opacity-90">© 2025 All Rights Reserved</p>
              <div className="space-y-2">
                <p className="font-medium">Content Creator / Coder</p>
                <p className="font-medium">Tech Enthusiast</p>
                <p className="font-medium">Sweden</p>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-lg font-medium mb-4">Contact / Socials</h3>
              <ul className="space-y-2">
                <li>
                  <a href="mailto:olle@example.com" className="hover:opacity-70 transition-opacity">
                    Email
                  </a>
                </li>
                <li>
                  <a href="https://youtube.com/@olleevertsson" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                    YouTube
                  </a>
                </li>
                <li>
                  <a href="https://twitter.com/olleevertsson" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com/in/olleevertsson" target="_blank" rel="noopener noreferrer" className="hover:opacity-70 transition-opacity">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/20 pt-16">
            <div className="text-center">
              <div className="text-6xl md:text-8xl font-light tracking-[0.2em] animate-pulse">
                <span className="inline-block animate-bounce" style={{ animationDelay: "0s" }}>
                  O
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.1s" }}>
                  L
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.2s" }}>
                  L
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.3s" }}>
                  E
                </span>
                <span className="inline-block mx-4"></span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.4s" }}>
                  E
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.5s" }}>
                  V
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.6s" }}>
                  E
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.7s" }}>
                  R
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.8s" }}>
                  T
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.9s" }}>
                  S
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "1s" }}>
                  S
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "1.1s" }}>
                  O
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "1.2s" }}>
                  N
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
