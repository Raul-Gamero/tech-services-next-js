"use client"

import { Eye, Gem, Zap } from "lucide-react" // Replaced Heart with Gem, added Zap
import Image from "next/image"

export default function MissionVisionValues() {
  const items = [
    {
      icon: Zap,
      title: "Our Mission",
      description:
        "To empower global enterprises with transformative technology, fostering innovation and driving sustainable growth in a rapidly evolving digital landscape.",
      color: "from-blue-500 to-cyan-400",
      shadow: "shadow-blue-500/30",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop&crop=center",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description:
        "To be the undisputed global leader in pioneering digital solutions, shaping the future of industries and creating unparalleled value for our clients and partners.",
      color: "from-purple-500 to-pink-400",
      shadow: "shadow-purple-500/30",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=center",
    },
    {
      icon: Gem,
      title: "Our Core Values",
      description:
        "Excellence, Integrity, Innovation, Client-Centricity, and Global Collaboration. These pillars guide every decision and action we take.",
      color: "from-green-500 to-teal-400",
      shadow: "shadow-green-500/30",
      image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop&crop=center",
    },
  ]

  return (
    <section className="py-24 bg-background text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-8 transition-all duration-800">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-black">Our Guiding Principles</h2>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed text-black">
            The unwavering commitments that define our identity and drive our pursuit of global excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {items.map((item, index) => (
            <div
              key={item.title}
              className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-800 group glassmorphic-card rounded-3xl p-8 h-full hover-lift"
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="relative text-center md:text-left">
                <div className="relative mb-6 rounded-2xl overflow-hidden">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    width={400}
                    height={200}
                    className="w-full h-48 object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-80`} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className={`inline-flex p-4 rounded-xl bg-white/20 backdrop-blur-sm shadow-lg transform group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300`}
                    >
                      <item.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{item.title}</h3>
                <p className="leading-relaxed text-lg text-black">{item.description}</p>
                <div
                  className={`absolute -bottom-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-tl ${item.color} opacity-10 group-hover:opacity-20 transition-opacity duration-300 -z-10`}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
