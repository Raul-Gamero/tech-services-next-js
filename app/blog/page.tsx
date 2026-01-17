"use client"

import { useEffect } from "react"
import { Calendar, ArrowRight } from "lucide-react"
import Header from "@/components/header"
import Image from "next/image" // Added for Next/Image if needed for placeholders

const blogPosts = [
  {
    id: "1",
    title: "The Future of AI in Business: Trends & Transformations",
    image: "/futuristic-ai-business.png",
    date: "2025-05-15",
    excerpt:
      "Explore how artificial intelligence is revolutionizing modern business operations, from automation to strategic decision-making.",
    category: "Artificial Intelligence",
  },
  {
    id: "2",
    title: "Web Development Horizons: Innovations Shaping 2025",
    image: "/modern-web-development-abstract.png",
    date: "2025-05-10",
    excerpt:
      "Stay ahead of the curve with the latest advancements in web development technologies, frameworks, and user experience design.",
    category: "Web Development",
  },
  {
    id: "3",
    title: "Cybersecurity Imperatives: Fortifying Your Digital Fortress",
    image: "/cybersecurity-shield-digital.png",
    date: "2025-05-05",
    excerpt:
      "Discover essential security measures and proactive strategies every enterprise must implement to combat evolving cyber threats.",
    category: "Cybersecurity",
  },
  {
    id: "4",
    title: "Mastering Digital Marketing: Strategies for Unprecedented Growth",
    image: "/placeholder-jacdv.png",
    date: "2025-05-01",
    excerpt:
      "Unlock effective, data-driven strategies to significantly boost your online presence, engagement, and conversion rates.",
    category: "Digital Marketing",
  },
  {
    id: "5",
    title: "The Power of Cloud: Scaling Your Business with Next-Gen Solutions",
    image: "/abstract-cloud-network.png",
    date: "2025-04-28",
    excerpt:
      "Learn how cutting-edge cloud technologies can optimize operations, enhance scalability, and drive efficiency for your business.",
    category: "Cloud Computing",
  },
  // Add more posts if desired
]

const BlogPostCard = ({ post, index }: { post: any; index: number }) => (
  <div
    className="animate-on-scroll opacity-0 translate-y-8 transition-all duration-800 group glassmorphic-card rounded-2xl overflow-hidden hover-lift"
    style={{ transitionDelay: `${index * 150}ms` }}
  >
    <article className="flex flex-col h-full">
      <div className="relative overflow-hidden">
        <Image
          src={post.image || "/placeholder.svg?height=240&width=400"}
          alt={post.title}
          width={400}
          height={240}
          className="w-full h-60 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <span className="absolute top-4 right-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
          {post.category}
        </span>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center text-sm text-gray-400 mb-3">
          <Calendar className="h-4 w-4 mr-2 text-cyan-400" />
          {new Date(post.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>

        <h3 className="text-xl font-bold text-gray-100 mb-3 group-hover:text-cyan-300 transition-colors line-clamp-2">
          {post.title}
        </h3>

        <p className="text-gray-300 text-sm mb-6 line-clamp-3 flex-grow">{post.excerpt}</p>

        <div className="mt-auto">
          <a
            href={`/blog/${post.id}`} // Assuming dynamic blog post pages later
            className="inline-flex items-center text-cyan-400 font-medium text-sm group-hover:text-cyan-300 transition-colors"
          >
            Read More
            <ArrowRight className="h-4 w-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </article>
  </div>
)

export default function BlogPage() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in")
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
      <main className="bg-gradient-to-br from-gray-900 via-blue-950 to-purple-950 text-white min-h-screen">
        <div className="pt-32 pb-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-8 transition-all duration-800">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">Tech Insights & Innovations</h1>
              <p className="text-xl md:text-2xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
                Explore the latest trends, expert analyses, and groundbreaking ideas shaping the future of technology
                and business.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <BlogPostCard key={post.id} post={post} index={index} />
              ))}
            </div>

            {/* Pagination (Placeholder) - Could be added later */}
            <div className="text-center mt-20 animate-on-scroll opacity-0 translate-y-4 transition-all duration-800 delay-500">
              <button className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 group">
                Load More Articles
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
