"use client"

import type React from "react"
import { useEffect } from "react"

import { Check, Star, ArrowRight, Zap, Gem, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Header from "@/components/header"

const basicFeatures = [
  "Single-Page Website Design",
  "Basic Logo Design or Enhancement",
  "Essential Content Management",
  "Mobile-Responsive Design",
  "Contact Form Integration",
  "Social Media Links Setup",
  "Basic SEO Optimization",
  "Standard Hosting & Domain Setup",
  "2 Design Revisions Included",
  "Email Support",
  "🎁 Bonus: 50 Standard Business Cards",
]

const standardFeatures = [
  "Complete Single-Page Website",
  "Tailored Interactive Design",
  "Full Content Management System (CMS)",
  "Custom Logo & Visual Assets",
  "Professional Infomercial Video Production",
  "Dynamic Sliding Banners",
  "Reliable Hosting & Domain Setup",
  "Smart Form Integration (FAQs/Contact)",
  "Seamless Social Media Integration",
  "100% Responsive Design Across Devices",
  "Google Maps & Business Listing",
  "🎁 Bonus: 100 Premium Printed Business Cards",
]

const premiumFeatures = [
  "Up to 5 Custom-Designed Pages (e.g., Home, Services, About, Contact, Gallery)",
  "Advanced Interactive & Animated Design",
  "Enhanced CMS with Custom Functionalities",
  "Full Logo Redesign or New Creation",
  "Premium Infomercial Video with Advanced Effects",
  "Multiple Dynamic Sliding Banners",
  "Premium Hosting & Domain with Enhanced Security",
  "Custom Smart Forms with Conditional Logic",
  "Comprehensive Social Media Integration & Strategy",
  "Pixel-Perfect Full Responsiveness",
  "🎁 Bonus: 200 Luxury Printed Business Cards",
  "Google Business Profile Optimization & Management",
  "Advanced SEO Strategy for Top-Tier Results",
]

const PackageCard = ({
  title,
  subtitle,
  price,
  pricePeriod = "One-time Investment",
  features,
  illustration,
  mascotSrc,
  mascotAlt,
  buttonText,
  buttonIcon: ButtonIcon,
  isPremium = false,
  isBasic = false,
  popular = false,
  index = 0,
}: {
  title: string
  subtitle: string
  price: string
  pricePeriod?: string
  features: string[]
  illustration: string
  mascotSrc: string
  mascotAlt: string
  buttonText: string
  buttonIcon: React.ElementType
  isPremium?: boolean
  isBasic?: boolean
  popular?: boolean
  index?: number
}) => {
  const getColorScheme = () => {
    if (isPremium)
      return {
        border: "border-secondary/70",
        text: "text-secondary",
        accent: "text-secondary",
        button: "bg-gradient-to-r from-secondary to-purple-400 hover:from-secondary/90 hover:to-purple-500",
      }
    if (isBasic)
      return {
        border: "border-primary/50",
        text: "text-primary",
        accent: "text-primary",
        button: "bg-gradient-to-r from-primary to-blue-400 hover:from-primary/90 hover:to-blue-500",
      }
    return {
      border: "border-primary/60",
      text: "text-primary",
      accent: "text-secondary",
      button: "bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90",
    }
  }

  const colors = getColorScheme()

  return (
    <div
      className={`animate-on-scroll opacity-0 translate-y-8 transition-all duration-1000 bg-card border rounded-3xl p-8 shadow-lg relative overflow-hidden hover:shadow-xl hover:-translate-y-1 border-2 ${colors.border}`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      {popular && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-0">
          <div className="bg-gradient-to-r from-secondary to-primary text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg transform rotate-[-5deg]">
            MOST POPULAR
          </div>
        </div>
      )}

      <div className="relative z-10 flex flex-col h-full">
        <div className="text-center mb-6 pt-8">
          <h3 className={`text-2xl sm:text-3xl font-bold mb-2 ${colors.text}`}>{title}</h3>
          <p className="text-muted-foreground text-sm">{subtitle}</p>
        </div>
        <div className="text-center mb-8">
          <span className={`text-4xl sm:text-5xl font-extrabold ${colors.accent}`}>{price}</span>
          <span className="text-muted-foreground text-sm block mt-1">{pricePeriod}</span>
        </div>
        <ul className="space-y-3 mb-8 flex-grow">
          {features.map((feature, idx) => (
            <li key={idx} className="flex items-start space-x-3">
              <Check
                className={`h-5 w-5 mt-1 flex-shrink-0 ${isBasic ? "text-primary" : isPremium ? "text-secondary" : "text-primary"}`}
              />
              <span className="text-foreground text-sm leading-relaxed">{feature}</span>
            </li>
          ))}
        </ul>
        <div className="bg-muted/50 rounded-xl p-4 my-6 text-center">
          <div className="flex items-center justify-center space-x-2 mb-1">
            <Star className={`h-5 w-5 ${colors.accent}`} />
            <span className={`font-semibold ${colors.text}`}>Add-on Available</span>
          </div>
          <p className="text-muted-foreground text-xs">Social Media Management: $150/month</p>
        </div>

        <Button
          size="lg"
          className={`w-full font-semibold text-lg py-3.5 group transform hover:scale-105 transition-all duration-300 text-white ${colors.button}`}
          asChild
        >
          <Link href={`/contact?package=${isBasic ? "Basic" : isPremium ? "Premium" : "Standard"}`}>
            {buttonText}
            <ButtonIcon className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </div>
    </div>
  )
}

export default function PackagesPage() {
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
      <main className="bg-background text-foreground min-h-screen">
        <div className="pt-32 pb-20 bg-gradient-to-br from-background to-primary/5">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-8 transition-all duration-800">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-foreground">
                Our Service Packages
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Choose the perfect plan to elevate your digital presence and accelerate your business growth.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 xl:gap-10 max-w-7xl mx-auto">
              <PackageCard
                title="Basic Package"
                subtitle="Perfect for Getting Started"
                price="$800"
                features={basicFeatures}
                illustration="/tech-woman-laptop.png"
                mascotSrc="/images/ai-mascot.png"
                mascotAlt="Tech Services AI Mascot - Basic"
                buttonText="Start Basic"
                buttonIcon={Sparkles}
                isBasic
                index={0}
              />
              <PackageCard
                title="Standard Package"
                subtitle="Everything You Need to Get Started"
                price="$1,600"
                features={standardFeatures}
                illustration="/tech-woman-laptop.png"
                mascotSrc="/images/ai-mascot.png"
                mascotAlt="Tech Services AI Mascot"
                buttonText="Choose Standard"
                buttonIcon={ArrowRight}
                popular
                index={1}
              />
              <PackageCard
                title="Premium Package"
                subtitle="Take Your Digital Presence to the Next Level"
                price="$2,800"
                features={premiumFeatures}
                illustration="/placeholder-fslku.png"
                mascotSrc="/images/ai-mascot.png"
                mascotAlt="Tech Services AI Mascot - Premium"
                buttonText="Go Premium"
                buttonIcon={Gem}
                isPremium
                index={2}
              />
            </div>

            <div className="text-center mt-20 animate-on-scroll opacity-0 translate-y-8 transition-all duration-800 delay-500">
              <h3 className="text-3xl font-semibold mb-6 text-foreground">Need a Custom Solution?</h3>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Every business is unique. If our standard packages don't perfectly fit your needs, we'll craft a bespoke
                solution tailored just for you.
              </p>
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold transform hover:scale-105 transition-all duration-300 group text-lg px-10 py-4"
                asChild
              >
                <Link href="/contact?subject=CustomSolution">
                  <Zap className="mr-3 h-6 w-6 group-hover:animate-ping" />
                  Discuss Custom Project
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
