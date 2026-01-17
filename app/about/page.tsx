"use client"

import { useEffect } from "react"
import { Users, TrendingUp, Brain, ShieldCheck } from "lucide-react" // Added more icons
import Image from "next/image"
import Header from "@/components/header"
import MissionVisionValues from "@/components/mission-vision-values" // Re-using this component
import StrongCTA from "@/components/strong-cta"

const companyHighlights = [
  {
    icon: Brain,
    title: "Strategic Market Intelligence",
    description:
      "Deep market analysis and foresight to position your business for sustained success and competitive advantage.",
    color: "from-primary to-blue-400",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&crop=center",
  },
  {
    icon: Users,
    title: "Client-Centric Approach",
    description:
      "Dedicated partnership focused on understanding your unique needs and delivering tailored, impactful solutions.",
    color: "from-secondary to-purple-400",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=300&fit=crop&crop=center",
  },
  {
    icon: ShieldCheck,
    title: "Uncompromising Quality & Security",
    description: "Premium, secure, and reliable services built on a foundation of trust and excellence.",
    color: "from-primary to-secondary",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop&crop=center",
  },
  {
    icon: TrendingUp,
    title: "Future-Focused Innovation",
    description:
      "Constantly exploring emerging technologies to provide you with cutting-edge, growth-oriented strategies.",
    color: "from-secondary to-primary",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop&crop=center",
  },
]

export default function AboutPage() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in")
          if (entry.target.classList.contains("animate-left")) {
            entry.target.classList.remove("animate-in")
            entry.target.classList.add("animate-fade-in-left")
          }
          if (entry.target.classList.contains("animate-right")) {
            entry.target.classList.remove("animate-in")
            entry.target.classList.add("animate-fade-in-right")
          }
        }
      })
    }, observerOptions)

    const animatedElements = document.querySelectorAll(".animate-on-scroll")
    animatedElements.forEach((el) => observer.observe(el))

    return () => {
      animatedElements.forEach((el) => observer.unobserve(el))
      observer.disconnect()
    }
  }, [])

  return (
    <>
      <Header />
      <main className="bg-background text-black min-h-screen">
        {/* Hero Section for About Page */}
        <section className="pt-40 pb-20 text-center relative overflow-hidden bg-gradient-to-br from-background to-primary/5">
          <div className="absolute inset-0 opacity-10">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id="aboutPattern"
                  patternUnits="userSpaceOnUse"
                  width="60"
                  height="60"
                  patternTransform="scale(1) rotate(30)"
                >
                  <path d="M0 10h60M10 0v60" stroke="rgb(51, 204, 255, 0.1)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#aboutPattern)" />
            </svg>
          </div>
          <div className="container mx-auto px-4 relative z-10 animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-black">
              About{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary">
                Tech Services LLC
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-black max-w-3xl mx-auto leading-relaxed">
              Pioneering digital transformation and shaping the future of technology with innovation, expertise, and a
              commitment to excellence.
            </p>
          </div>
        </section>

        {/* Core Story Section */}
        <section className="py-24 bg-card/50">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="animate-on-scroll opacity-0 animate-left transition-all duration-1000">
                <h2 className="text-3xl md:text-4xl font-bold text-black mb-8 tracking-tight">
                  Our Journey: Engineering the Future
                </h2>
                <p className="text-lg text-black mb-6 leading-relaxed">
                  Tech Services LLC was founded on the principle that technology, when expertly applied, can
                  revolutionize businesses and create lasting value. We are a premier technology powerhouse, dedicated
                  to architecting transformative digital experiences and pioneering innovative solutions that drive
                  global business evolution.
                </p>
                <p className="text-lg text-black mb-8 leading-relaxed">
                  With a legacy of excellence and a relentless pursuit of the future, we empower enterprises to navigate
                  complexity, unlock potential, and achieve unprecedented growth. Our multidisciplinary team of experts
                  combines deep industry knowledge with technological mastery to deliver results that redefine
                  possibilities.
                </p>
                <div className="flex items-center space-x-6 bg-card border border-border p-6 rounded-xl inline-flex shadow-sm">
                  <div className="flex items-center space-x-3">
                    <Image
                      src="/images/us-flag.png"
                      alt="United States"
                      width={32}
                      height={24}
                      className="w-8 h-6 rounded shadow-sm"
                    />
                    <Image
                      src="/images/eu-flag.png"
                      alt="European Union"
                      width={32}
                      height={24}
                      className="w-8 h-6 rounded shadow-sm"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-lg text-black">Global Presence</div>
                    <div className="text-sm text-primary">Serving clients internationally</div>
                  </div>
                </div>
              </div>

              <div className="animate-on-scroll opacity-0 animate-right transition-all duration-1000 delay-200">
                <div className="grid gap-8">
                  {companyHighlights.map((highlight, index) => (
                    <div
                      key={highlight.title}
                      className="flex items-start space-x-6 p-6 bg-card border border-border rounded-2xl hover:shadow-lg transition-all duration-300 group"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className="flex-shrink-0 relative">
                        <Image
                          src={highlight.image || "/placeholder.svg"}
                          alt={highlight.title}
                          width={80}
                          height={80}
                          className="w-20 h-20 rounded-xl object-cover shadow-lg"
                        />
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${highlight.color} opacity-20 rounded-xl`}
                        />
                        <div
                          className={`absolute inset-0 flex items-center justify-center bg-gradient-to-br ${highlight.color} opacity-90 rounded-xl group-hover:opacity-75 transition-opacity`}
                        >
                          <highlight.icon className="h-8 w-8 text-white" />
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-black mb-2">{highlight.title}</h3>
                        <p className="text-black leading-relaxed">{highlight.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission, Vision, Values Section - Re-using the component */}
        <MissionVisionValues />
        
      </main>
      <StrongCTA />
    </>
  )
}
