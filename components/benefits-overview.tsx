"use client"

import { Search, Share2, Mail, Code, Zap, Brain } from "lucide-react"
import Image from "next/image" // Import next/image

export default function BenefitsOverview() {
  const services = [
    {
      icon: Code,
      title: "Bespoke Web Development",
      description: "Cutting-edge, scalable websites tailored to your brand.",
      color: "from-primary to-secondary",
      imageSrc:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400&q=80",
    },
    {
      icon: Search,
      title: "Advanced SEO Strategies",
      description: "Dominate search rankings and amplify online visibility.",
      color: "from-green-500 to-emerald-400",
      imageSrc:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400&q=80",
    },
    {
      icon: Share2,
      title: "Dynamic Social Engagement",
      description: "Cultivate and captivate your audience across all platforms.",
      color: "from-pink-500 to-rose-400",
      imageSrc:
        "https://images.unsplash.com/photo-1611926653458-09294b3142bf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400&q=80",
    },
    {
      icon: Brain,
      title: "AI-Powered Content",
      description: "Intelligent, compelling content that drives conversions.",
      color: "from-orange-500 to-amber-400",
      imageSrc:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400&q=80",
    },
    {
      icon: Mail,
      title: "Automated Email Marketing",
      description: "Precision-targeted campaigns that deliver measurable results.",
      color: "from-secondary to-accent",
      imageSrc:
        "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400&q=80",
    },
    {
      icon: Zap,
      title: "Digital Transformation",
      description: "Holistic strategies for future-proofing your business.",
      color: "from-teal-500 to-cyan-400",
      imageSrc:
        "https://images.unsplash.com/photo-1518186285589-2f7649de83e0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400&q=80",
    },
  ]

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-background via-muted to-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-8 transition-all duration-800">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-foreground">
            Unlock Growth with Our Tech Solutions
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Experience the transformative power of digital innovation, tailored to elevate your business to new heights.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-800 group bg-card/80 backdrop-blur-sm border border-border/50 shadow-lg rounded-2xl hover-lift overflow-hidden"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="relative w-full h-48">
                <Image
                  src={service.imageSrc || "/placeholder.svg"}
                  alt={`${service.title} abstract visual`}
                  layout="fill"
                  objectFit="cover"
                  className="transition-transform duration-500 ease-in-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/60 via-transparent to-transparent"></div>
              </div>
              <div className="p-8">
                <div className="relative">
                  <div
                    className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${service.color} mb-6 shadow-lg transform group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300`}
                  >
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-card-foreground mb-3 group-hover:text-foreground transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground group-hover:text-card-foreground transition-colors leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <a
                    href="https://whatsapp.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                    </svg>
                    Contact Us
                  </a>
                  <div
                    className={`absolute -bottom-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-tl ${service.color} opacity-10 group-hover:opacity-25 group-hover:scale-125 transition-all duration-300 -z-10`}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
