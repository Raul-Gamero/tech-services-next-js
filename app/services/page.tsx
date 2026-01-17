"use client" // Added missing semicolon to fix syntax error
import StrongCTA from "@/components/strong-cta"

import { useEffect } from "react"
import {
  Globe,
  Search,
  Smartphone,
  Shield,
  Database,
  Settings,
  Palette,
  Code,
  BarChart,
  Video,
  Cloud,
  ArrowRight,
} from "lucide-react"
import Header from "@/components/header"
import Image from "next/image"
import Link from "next/link"

const digitalServices = [
  {
    icon: BarChart,
    title: "Digital Marketing",
    description: "Strategic campaigns to boost your online reach and engagement.",
    color: "from-primary to-secondary",
    imageSrc: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop&crop=center",
    slug: "digital-marketing",
  },
  {
    icon: Palette,
    title: "Branding & Design",
    description: "Crafting unique brand identities and stunning visual designs.",
    color: "from-secondary to-primary",
    imageSrc: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=400&fit=crop&crop=center",
    slug: "branding-design",
  },
  {
    icon: Code,
    title: "Web Development",
    description: "Building responsive, high-performance websites and web applications.",
    color: "from-primary to-secondary",
    imageSrc: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop&crop=center",
    slug: "web-development",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description: "Improving search engine rankings to drive organic traffic.",
    color: "from-secondary to-primary",
    imageSrc: "https://images.unsplash.com/photo-1562577309-2592ab84b1bc?w=800&h=400&fit=crop&crop=center",
    slug: "seo-optimization",
  },
  {
    icon: Globe,
    title: "Web Design",
    description: "Creating intuitive and visually appealing user experiences.",
    color: "from-primary to-secondary",
    imageSrc: "https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=800&h=400&fit=crop&crop=center",
    slug: "web-design",
  },
  {
    icon: Video,
    title: "Video Production & Editing",
    description: "Creating compelling video content for marketing and brand storytelling.",
    color: "from-secondary to-primary",
    imageSrc: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=400&fit=crop&crop=center",
    slug: "video-production",
  },
]

const softwareServices = [
  {
    icon: Shield,
    title: "Cybersecurity Solutions",
    description: "Protecting your digital assets with advanced security measures.",
    color: "from-primary to-secondary",
    imageSrc: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop&crop=center",
    slug: "cybersecurity-solutions",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Developing innovative mobile apps for iOS and Android platforms.",
    color: "from-secondary to-primary",
    imageSrc: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop&crop=center",
    slug: "mobile-app-development",
  },
  {
    icon: Settings,
    title: "Custom Software",
    description: "Tailored software solutions to meet your specific business needs.",
    color: "from-primary to-secondary",
    imageSrc: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop&crop=center",
    slug: "custom-software",
  },
  {
    icon: Database,
    title: "Data Management & Analytics",
    description: "Leveraging data to provide actionable insights and drive decisions.",
    color: "from-secondary to-primary",
    imageSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop&crop=center",
    slug: "data-management-analytics",
  },
  {
    icon: Globe,
    title: "CMS & Platform Solutions",
    description: "Implementing and customizing content management systems.",
    color: "from-primary to-secondary",
    imageSrc: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=800&h=400&fit=crop&crop=center",
    slug: "cms-platform-solutions",
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure & DevOps",
    description: "Scalable cloud solutions and automated deployment pipelines.",
    color: "from-secondary to-primary",
    imageSrc: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop&crop=center",
    slug: "cloud-infrastructure-devops",
  },
]

const ServiceCard = ({ service, index, delay = 0 }: { service: any; index: number; delay?: number }) => (
  <div
    className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-700 group glassmorphic-card rounded-2xl hover-lift overflow-hidden hover:-rotate-1"
    style={{ transitionDelay: `${delay + index * 100}ms` }}
  >
    {service.imageSrc && (
      <div className="relative w-full h-40">
        <Image
          src={service.imageSrc || "/placeholder.svg"}
          alt={`${service.title} visual representation`}
          layout="fill"
          objectFit="cover"
          className="transition-transform duration-300 ease-in-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent"></div>
      </div>
    )}
    <div className="p-6">
      <div className="relative">
        <div
          className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.color} mb-6 shadow-lg transform group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300`}
        >
          <service.icon className="h-7 w-7 text-white" />
        </div>
        <h3 className="text-xl font-semibold text-black group-hover:text-black transition-colors duration-300 mb-2">
          {service.title}
        </h3>
        <p className="text-black text-sm leading-relaxed group-hover:text-black transition-colors duration-300 mb-6">
          {service.description}
        </p>
        <Link href={`/services/${service.slug}`}>
          <button
            className={`w-full bg-gradient-to-r ${service.color} text-white font-semibold py-3 px-6 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group/btn`}
          >
            Learn More
            <ArrowRight className="h-4 w-4 transform group-hover/btn:translate-x-1 transition-transform duration-300" />
          </button>
        </Link>
        <div
          className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${service.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-b-2xl`}
        ></div>
      </div>
    </div>
  </div>
)

export default function ServicesPage() {
  useEffect(() => {
    try {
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
    } catch (error) {
      console.error("Animation observer error:", error)
    }
  }, [])

  return (
    <>
      <Header />
      <main className="bg-background text-black min-h-screen">
        <div className="pt-32 pb-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-8 transition-all duration-800">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-black">
                Our Comprehensive Services
              </h1>
              <p className="text-xl md:text-2xl text-black max-w-3xl mx-auto leading-relaxed">
                Explore our full suite of technology solutions, meticulously designed to empower your business and drive
                innovation.
              </p>
            </div>

            <div className="mb-20">
              <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-12 text-center animate-on-scroll opacity-0 translate-y-4 transition-all duration-800">
                Digital Marketing & Creative Services
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {digitalServices.map((service, index) => (
                  <ServiceCard key={service.title} service={service} index={index} />
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary mb-12 text-center animate-on-scroll opacity-0 translate-y-4 transition-all duration-800">
                Software Development & Data Solutions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {softwareServices.map((service, index) => (
                  <ServiceCard key={service.title} service={service} index={index} delay={300} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <StrongCTA />
    </>
  )
}
