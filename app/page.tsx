"use client"

import { useEffect } from "react"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import ClientLogosCarousel from "@/components/client-logos-carousel"
import BenefitsOverview from "@/components/benefits-overview"
import TestimonialsCarousel from "@/components/testimonials-carousel"
import StrongCTA from "@/components/strong-cta"

export default function HomePage() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in") // General fade-in-up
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

    return () => observer.disconnect()
  }, [])

  return (
    <main className="min-h-screen text-foreground">
      <Header />
      <HeroSection />
      <ClientLogosCarousel />
      <BenefitsOverview />
      <TestimonialsCarousel />
      <StrongCTA />
    </main>
  )
}
