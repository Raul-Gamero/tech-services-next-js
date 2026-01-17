"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Play } from "lucide-react"
import Link from "next/link"

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-white via-yellow-50 to-blue-50 text-foreground"
    >
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-yellow-100/30 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000">
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-card border border-border text-primary rounded-full text-sm font-medium mb-4 shadow-sm">
                Think Big and We'll Make It Bigger
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6 tracking-tight">
              <span className="block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Tech Services LLC
              </span>
              <span className="block text-foreground mt-2">
                Tech Solutions, Innovation, & Cloud Precision For Every Company.
              </span>
            </h1>

            <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
              Shaping tomorrow's technology, one innovative step at a time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transform hover:scale-105 transition-all duration-300 group px-8 py-3 text-lg shadow-lg"
                asChild
              >
                <Link href="/contact?subject=StartGrowing">
                  Start Growing Now
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground transform hover:scale-105 transition-all duration-300 group px-8 py-3 text-lg bg-transparent shadow-sm"
                asChild
              >
                <Link href="/contact?subject=ContactNow">
                  <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  Contact Now
                </Link>
              </Button>
            </div>
          </div>

          <div className="animate-on-scroll opacity-0 animate-right transition-all duration-1000 delay-300">
            <div className="relative bg-card/50 backdrop-blur-sm border border-border/50 shadow-xl rounded-3xl p-6">
              <img
                src="/futuristic-tech-woman-graphs.png"
                alt="Professional tech consultant analyzing data and growth metrics"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
              <div className="absolute top-4 right-4 w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg animate-float">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-4 h-4 text-white"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"
                  />
                </svg>
              </div>
              <div className="absolute bottom-4 left-4 w-10 h-10 bg-gradient-to-br from-secondary to-accent rounded-2xl flex items-center justify-center shadow-lg animate-float delay-500 transform rotate-12">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5 text-white"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-3.75 2.063M21.75 12l-4.179-2.25m0 0L12 14.25l-5.571-3M3.375 7.5l2.25-1.25M21.75 7.5l-2.25-1.25"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
