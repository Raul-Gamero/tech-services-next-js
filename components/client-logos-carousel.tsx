"use client"

import type React from "react"

import { useEffect, useState } from "react"
import Image from "next/image"

const clients = [
  {
    name: "Madaes Home Service Inc",
    logo: "/images/clients/madaes-home-service.png",
  },
  {
    name: "Precious Home Cleaning Services",
    logo: "/images/clients/precious-home-cleaning.png",
  },
  {
    name: "Maldonado's Roofing & Siding LLC",
    logo: "/images/clients/maldonados-roofing.png",
  },
  {
    name: "EVP Construction & Remodeling LLC",
    logo: "/images/clients/evp-construction.png",
  },
  {
    name: "Honduras Restaurant",
    logo: "/images/clients/honduras-restaurant.png",
  },
  {
    name: "Intergri Construction LLC",
    logo: "/images/clients/intergri-construction.png",
  },
  {
    name: "Alex Construction USA LLC",
    logo: "/images/clients/alex-construction.png",
  },
  {
    name: "Darwin Construction LLC",
    logo: "/images/clients/darwin-construction.png",
  },
  {
    name: "Mercadito Oasis",
    logo: "/images/clients/mercadito-oasis.png",
  },
  {
    name: "Macias Detailed Cleaning LLC",
    logo: "/images/clients/macias-cleaning.png",
  },
  {
    name: "Garcia & Santos LLC Cleaning Services",
    logo: "/images/clients/garcia-santos-cleaning.png",
  },
]

export default function ClientLogosCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [logosPerPage, setLogosPerPage] = useState(4)
  const [totalPages, setTotalPages] = useState(Math.ceil(clients.length / 4))

  useEffect(() => {
    const updateLogosPerPage = () => {
      if (window.innerWidth < 640) {
        setLogosPerPage(2) // Mobile: 2 logos per page
      } else if (window.innerWidth < 1024) {
        setLogosPerPage(3) // Tablet: 3 logos per page
      } else {
        setLogosPerPage(4) // Desktop: 4 logos per page
      }
    }

    updateLogosPerPage()
    window.addEventListener("resize", updateLogosPerPage)
    return () => window.removeEventListener("resize", updateLogosPerPage)
  }, [])

  useEffect(() => {
    setTotalPages(Math.ceil(clients.length / logosPerPage))
    setCurrentIndex(0) // Reset to first page when layout changes
  }, [logosPerPage])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % totalPages)
    }, 3000)

    return () => clearInterval(interval)
  }, [totalPages])

  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return

    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe && currentIndex < totalPages - 1) {
      setCurrentIndex(currentIndex + 1)
    }
    if (isRightSwipe && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-br from-background via-primary/5 to-secondary/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background/40 to-background"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section header */}
        <div className="text-center mb-8 sm:mb-12 animate-on-scroll">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-3 sm:mb-4">
            Trusted by Top Companies
          </h2>
          <p className="text-base sm:text-lg text-black max-w-2xl mx-auto px-4">
            We're proud to partner with industry leaders who trust us to deliver exceptional results
          </p>
        </div>

        <div className="relative">
          <div
            className="overflow-hidden touch-pan-y"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-1000 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {Array.from({ length: totalPages }).map((_, pageIndex) => (
                <div
                  key={pageIndex}
                  className="flex-shrink-0 w-full flex justify-center items-center gap-4 sm:gap-6 lg:gap-8 px-2 sm:px-4"
                >
                  {clients.slice(pageIndex * logosPerPage, (pageIndex + 1) * logosPerPage).map((client) => (
                    <div key={client.name} className="flex-1 max-w-[140px] sm:max-w-[180px] lg:max-w-xs">
                      <div className="h-24 sm:h-32 lg:h-40 flex items-center justify-center hover:scale-105 transition-all duration-300 p-2">
                        <Image
                          src={client.logo || "/placeholder.svg"}
                          alt={client.name}
                          width={160}
                          height={100}
                          className="max-w-full max-h-full object-contain hover:scale-110 transition-transform duration-300"
                          sizes="(max-width: 640px) 140px, (max-width: 1024px) 180px, 200px"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-6 sm:mt-8 space-x-2">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 touch-manipulation ${
                currentIndex === index
                  ? "bg-secondary w-6 sm:w-8"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/50 active:bg-muted-foreground/60"
              }`}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>

        <div className="text-center mt-4 sm:hidden">
          <p className="text-xs text-black">Swipe left or right to browse</p>
        </div>
      </div>
    </section>
  )
}
