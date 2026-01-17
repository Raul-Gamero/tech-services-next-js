"use client"

import { useState, useEffect } from "react"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TestimonialsCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const testimonials = [
    {
      name: "Garcia Santos Cleaning Services",
      rating: 5,
      text: "I was pleased to acquire their services. They have a complete package where they help you with everything to digitize your business. My website is amazing. Thank you for everything. Highly recommended service.",
    },
    {
      name: "Honduras Restaurant",
      rating: 5,
      text: "Thanks to their support in the process of opening my business, they created our website, they took care of my social networks, the creation of the menu, flyers, everything was a success, very happy and grateful, they are professional, attentive and I recommend them to everyone",
    },
    {
      name: "Dooshik Kang",
      rating: 5,
      text: "I want to thank you for the incredible attention and impeccable service I received. I am very satisfied with this business and with the experience in general. I will definitely recommend them to others!",
    },
    {
      name: "Jahdiel Berrios",
      rating: 5,
      text: "They are sensational guys and their service is the best, good customer service, their designs are very creative and the result of my website was great, I totally recommend it for all businesses",
    },
    {
      name: "EVC Construction and Remodeling",
      rating: 5,
      text: "I am very grateful and happy for their service, they helped me a lot to improve my image, they made my website, they designed my logo, cards, signs and t-shirts, I totally recommend them",
    },
    {
      name: "Sharon Berrios",
      rating: 5,
      text: "They are excellent guys, professionals in everything they do and their attention to detail is sensational, they are number 1 in their service, I recommend them to all those who are looking for help in their business",
    },
    {
      name: "Mario Ballinas",
      rating: 5,
      text: "This is a first class act! We started by sharing our ideas and goals with Tatiana. We had a vision. She took that vision and made it a reality. Our logo and business cards represent us in every aspect. Since going public with Tatiana creation we have been contacted numerous times. Her marketing tactics work!!! Thank you for everything, and God bless you!!!",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length)
    }, 6000) // Slightly longer interval
    return () => clearInterval(timer)
  }, [testimonials.length])

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % testimonials.length)
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="py-24 bg-gradient-to-b from-muted to-background text-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 animate-on-scroll opacity-0 translate-y-8 transition-all duration-800">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-foreground">
            Testimonials from Google: See What Our Clients Are Saying!
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Hear directly from leaders who've partnered with us to achieve extraordinary results.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-3xl">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 px-2 md:px-4">
                  <div className="bg-card/80 backdrop-blur-sm border border-border/50 shadow-lg rounded-2xl p-8 md:p-10 text-center min-h-[280px] flex flex-col justify-center">
                    <div className="flex justify-center mb-5">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-6 w-6 text-primary fill-current" />
                      ))}
                    </div>
                    <blockquote className="text-lg md:text-xl text-card-foreground mb-8 italic leading-relaxed">
                      "{testimonial.text}"
                    </blockquote>
                    <div className="text-center">
                      <div className="font-semibold text-lg text-foreground mb-1">{testimonial.name}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center items-center mt-10 space-x-3">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="rounded-full bg-card/50 border-border text-foreground hover:bg-card h-10 w-10"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "bg-primary scale-125"
                    : "bg-muted-foreground/50 hover:bg-muted-foreground/70"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="rounded-full bg-card/50 border-border text-foreground hover:bg-card h-10 w-10"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
