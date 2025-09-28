"use client"

import { useState, useEffect } from "react"
import { Search } from "lucide-react"

export default function HomePage() {
  const [isScrolled, setIsScrolled] = useState(false)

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
              COLORS AND THE KIDS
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
                Work
              </a>
              <a
                href="#"
                className={`transition-colors duration-300 hover:opacity-70 ${
                  isScrolled ? "text-black" : "text-white"
                }`}
              >
                Index
              </a>
              <a
                href="#"
                className={`transition-colors duration-300 hover:opacity-70 ${
                  isScrolled ? "text-black" : "text-white"
                }`}
              >
                Blog
              </a>
              <a
                href="#"
                className={`transition-colors duration-300 hover:opacity-70 ${
                  isScrolled ? "text-black" : "text-white"
                }`}
              >
                Process
              </a>
              <a
                href="#"
                className={`transition-colors duration-300 hover:opacity-70 ${
                  isScrolled ? "text-black" : "text-white"
                }`}
              >
                Shop
              </a>
              <a
                href="#"
                className={`transition-colors duration-300 hover:opacity-70 ${
                  isScrolled ? "text-black" : "text-white"
                }`}
              >
                Info
              </a>
              <Search
                className={`w-5 h-5 transition-colors duration-300 ${isScrolled ? "text-black" : "text-white"}`}
              />
            </nav>
          </div>
        </div>
      </header>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center">
          <h1 className="text-8xl font-light text-black tracking-wider">Fussel</h1>
        </section>

        {/* Project Grid */}
        <section className="px-8 py-20">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Pioneer Project */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-square bg-black">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xq0dTosLNiDzE9Kwx0yX5vcgz1Gec1.png"
                  alt="Pioneer project"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-purple-600/0 group-hover:bg-purple-600/80 transition-all duration-500 flex items-center justify-center">
                  <span className="text-white text-4xl font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    Pioneer
                  </span>
                </div>
              </div>
              <h3 className="text-xl font-light mt-4 text-gray-600">Pioneer</h3>
            </div>

            {/* Fussel Project */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl aspect-square">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-UNLuFPbi7C7WWQf05Cj8z666N8pOJV.png"
                  alt="Fussel project"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-purple-600/0 group-hover:bg-purple-600/80 transition-all duration-500 flex items-center justify-center">
                  <span className="text-white text-4xl font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    Fussel
                  </span>
                </div>
              </div>
              <h3 className="text-xl font-light mt-4 text-gray-600">Fussel</h3>
            </div>
          </div>
        </section>

        {/* Abstract Art Section */}
        <section className="px-8 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl aspect-video">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image.png-PfyHQ3d0omB1DcoT9evM8hEx860i16.jpeg"
                alt="Abstract art composition"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-white text-9xl font-light tracking-[0.5em] opacity-80">CATK</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-blue-600 text-white px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
            {/* Brand and Newsletter */}
            <div className="md:col-span-2">
              <h2 className="text-2xl font-light mb-2">COLORS AND THE KIDS</h2>
              <p className="text-sm mb-8 opacity-90">© 2008–2025</p>

              <div className="flex gap-4 mb-4">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg bg-transparent border border-white/30 text-white placeholder-white/70 focus:outline-none focus:border-white/60"
                />
                <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                  Subscribe
                </button>
              </div>

              <label className="flex items-center gap-2 text-sm opacity-90">
                <input type="checkbox" className="rounded" />I agree to CATK's terms
              </label>
            </div>

            {/* Contact Info */}
            <div>
              <div className="mb-6">
                <p className="font-medium">Schönhauser Allee 163</p>
                <p>10435 Berlin</p>
                <p>Germany</p>
              </div>
              <p className="font-medium">+49 30 54 73 42 50</p>
            </div>

            {/* Links */}
            <div className="grid grid-cols-2 gap-8">
              <div>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="hover:opacity-70 transition-opacity">
                      Process
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:opacity-70 transition-opacity">
                      Info
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:opacity-70 transition-opacity">
                      Jobs
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:opacity-70 transition-opacity">
                      Legal Notice
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:opacity-70 transition-opacity">
                      Privacy Policy
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="hover:opacity-70 transition-opacity">
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:opacity-70 transition-opacity">
                      SoundCloud
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:opacity-70 transition-opacity">
                      Spotify
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:opacity-70 transition-opacity">
                      Apple Music
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:opacity-70 transition-opacity">
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 pt-16">
            <div className="text-center">
              <div className="text-6xl md:text-8xl font-light tracking-[0.2em] animate-pulse">
                <span className="inline-block animate-bounce" style={{ animationDelay: "0s" }}>
                  C
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.1s" }}>
                  O
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.2s" }}>
                  L
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.3s" }}>
                  O
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.4s" }}>
                  R
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.5s" }}>
                  S
                </span>
                <span className="inline-block mx-4"></span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.6s" }}>
                  A
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.7s" }}>
                  N
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.8s" }}>
                  D
                </span>
                <span className="inline-block mx-4"></span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "0.9s" }}>
                  T
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "1s" }}>
                  H
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "1.1s" }}>
                  E
                </span>
                <span className="inline-block mx-4"></span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "1.2s" }}>
                  K
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "1.3s" }}>
                  I
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "1.4s" }}>
                  D
                </span>
                <span className="inline-block animate-bounce" style={{ animationDelay: "1.5s" }}>
                  S
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
