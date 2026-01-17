import Header from "@/components/header"
import Image from "next/image"
import { Palette, Lightbulb, Eye, Zap, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function BrandingDesignPage() {
  return (
    <>
      <Header />
      <main className="bg-background text-foreground min-h-screen">
        <div className="pt-32 pb-24">
          <div className="container mx-auto px-4">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-primary to-secondary mb-6 shadow-lg">
                <Palette className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight text-foreground">
                Branding & Design Excellence
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Create a powerful brand identity that resonates with your audience and sets you apart from the
                competition.
              </p>
            </div>

            {/* Hero Image */}
            <div className="relative w-full h-96 mb-16 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&h=600&fit=crop&crop=center"
                alt="Creative Design Process"
                layout="fill"
                objectFit="cover"
                className="rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-2xl"></div>
            </div>

            {/* Benefits Section */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Why Invest in Professional Branding?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Lightbulb className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Brand Recognition</h3>
                  <p className="text-muted-foreground">
                    Build instant recognition with memorable visual elements that stick in customers' minds.
                  </p>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Eye className="h-12 w-12 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Professional Credibility</h3>
                  <p className="text-muted-foreground">
                    Establish trust and credibility with polished, professional design that reflects quality.
                  </p>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Zap className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Competitive Edge</h3>
                  <p className="text-muted-foreground">
                    Stand out in crowded markets with unique branding that differentiates your business.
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
                        <span className="text-card-foreground">Logo design and brand identity development</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Brand guidelines and style guide creation</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Marketing collateral and print design</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Digital asset creation and optimization</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Brand refresh and modernization</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-secondary">Our Creative Process</h3>
                    <div className="space-y-4">
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Discovery & Research</h4>
                        <p className="text-muted-foreground">
                          Deep dive into your brand values, target audience, and market positioning.
                        </p>
                      </div>
                      <div className="border-l-4 border-secondary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Concept Development</h4>
                        <p className="text-muted-foreground">
                          Create multiple design concepts that align with your brand vision.
                        </p>
                      </div>
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Refinement & Delivery</h4>
                        <p className="text-muted-foreground">
                          Perfect the chosen design and deliver comprehensive brand assets.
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
                Client Success Stories
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "The new brand identity completely transformed how customers perceive our business. Professional,
                    modern, and exactly what we envisioned."
                  </p>
                  <div className="text-primary font-semibold">- Lisa Rodriguez, Founder</div>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "Their attention to detail and creative vision exceeded our expectations. The brand guidelines are
                    comprehensive and easy to implement."
                  </p>
                  <div className="text-secondary font-semibold">- David Park, Marketing Manager</div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-card border border-border p-8 rounded-2xl shadow-sm">
              <h2 className="text-3xl font-bold mb-4 text-card-foreground">Ready to Transform Your Brand?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's create a brand identity that tells your story and drives business growth.
              </p>
              <Link href="/contact">
                <button className="bg-gradient-to-r from-primary to-secondary text-white font-semibold py-4 px-8 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 mx-auto">
                  Start Your Brand Journey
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
