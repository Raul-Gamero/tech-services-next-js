import Header from "@/components/header"
import Image from "next/image"
import { Globe, Eye, Smartphone, Users, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function WebDesignPage() {
  return (
    <>
      <Header />
      <main className="bg-background text-foreground min-h-screen">
        <div className="pt-32 pb-24">
          <div className="container mx-auto px-4">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-primary to-secondary mb-6 shadow-lg">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight text-foreground">
                Web Design Excellence
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Create stunning, user-friendly websites that captivate your audience and drive conversions.
              </p>
            </div>

            {/* Hero Image */}
            <div className="relative w-full h-96 mb-16 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=1200&h=600&fit=crop&crop=center"
                alt="Modern Web Design Interface"
                layout="fill"
                objectFit="cover"
                className="rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-2xl"></div>
            </div>

            {/* Benefits Section */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Why Great Web Design Matters
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Eye className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">First Impressions</h3>
                  <p className="text-muted-foreground">
                    Make a powerful first impression with visually stunning design that builds trust instantly.
                  </p>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Users className="h-12 w-12 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">User Experience</h3>
                  <p className="text-muted-foreground">
                    Create intuitive navigation and seamless user journeys that keep visitors engaged.
                  </p>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Smartphone className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Mobile Optimization</h3>
                  <p className="text-muted-foreground">
                    Ensure perfect functionality across all devices with responsive design principles.
                  </p>
                </div>
              </div>
            </div>

            {/* Our Expertise */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Our Design Expertise</h2>
              <div className="bg-card border border-border p-8 rounded-2xl shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-primary">Design Services</h3>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Custom website design and user interface creation</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Responsive design for all devices and screen sizes</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">User experience (UX) optimization and testing</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Landing page design and conversion optimization</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Website redesign and modernization</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-secondary">Design Process</h3>
                    <div className="space-y-4">
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Research & Planning</h4>
                        <p className="text-muted-foreground">
                          Understanding your audience and business goals to inform design decisions.
                        </p>
                      </div>
                      <div className="border-l-4 border-secondary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Design & Prototype</h4>
                        <p className="text-muted-foreground">
                          Create wireframes and high-fidelity designs with interactive prototypes.
                        </p>
                      </div>
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Test & Refine</h4>
                        <p className="text-muted-foreground">
                          User testing and iterative improvements for optimal performance.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Client Testimonials */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
                Design Success Stories
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "The new website design is absolutely beautiful and our conversion rate has increased by 60% since
                    launch."
                  </p>
                  <div className="text-primary font-semibold">- Rachel Thompson, E-commerce Manager</div>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "They perfectly captured our brand vision and created a website that truly represents who we are as
                    a company."
                  </p>
                  <div className="text-secondary font-semibold">- Mark Stevens, CEO</div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-card border border-border p-8 rounded-2xl shadow-sm">
              <h2 className="text-3xl font-bold mb-4 text-card-foreground">Ready to Transform Your Web Presence?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's create a website that captivates your audience and drives results.
              </p>
              <Link href="/contact">
                <button className="bg-gradient-to-r from-primary to-secondary text-white font-semibold py-4 px-8 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 mx-auto">
                  Start Your Design Project
                  <ArrowRight className="h-5 w-5" />
                </button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
