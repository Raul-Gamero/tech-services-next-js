import Header from "@/components/header"
import Image from "next/image"
import { Video, Play, Camera, Film, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function VideoProductionPage() {
  return (
    <>
      <Header />
      <main className="bg-background text-foreground min-h-screen">
        <div className="pt-32 pb-24">
          <div className="container mx-auto px-4">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-xl bg-primary mb-6 shadow-lg">
                <Video className="h-8 w-8 text-primary-foreground" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Video Production Excellence
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Create compelling video content that tells your story, engages your audience, and drives meaningful
                results.
              </p>
            </div>

            {/* Hero Image */}
            <div className="relative w-full h-96 mb-16 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&h=600&fit=crop&crop=center"
                alt="Video Production Setup"
                layout="fill"
                objectFit="cover"
                className="rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-2xl"></div>
            </div>

            {/* Benefits Section */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Why Video Content is Essential
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <Play className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Higher Engagement</h3>
                  <p className="text-muted-foreground">
                    Video content generates 1200% more shares than text and images combined.
                  </p>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <Camera className="h-12 w-12 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Brand Storytelling</h3>
                  <p className="text-muted-foreground">
                    Tell your brand story in a compelling way that resonates with your audience.
                  </p>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <Film className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Conversion Boost</h3>
                  <p className="text-muted-foreground">
                    Landing pages with video can increase conversions by up to 80%.
                  </p>
                </div>
              </div>
            </div>

            {/* Our Expertise */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
                Our Video Production Services
              </h2>
              <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-primary">Production Services</h3>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Corporate videos and brand documentaries</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Product demonstrations and explainer videos</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Social media content and promotional videos</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Training videos and educational content</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Event coverage and testimonial videos</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-secondary">Production Process</h3>
                    <div className="space-y-4">
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Pre-Production</h4>
                        <p className="text-muted-foreground">
                          Concept development, scripting, storyboarding, and planning.
                        </p>
                      </div>
                      <div className="border-l-4 border-secondary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Production</h4>
                        <p className="text-muted-foreground">
                          Professional filming with high-quality equipment and experienced crew.
                        </p>
                      </div>
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Post-Production</h4>
                        <p className="text-muted-foreground">
                          Expert editing, color correction, sound design, and final delivery.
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
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "The promotional video they created for us exceeded all expectations. It perfectly captured our
                    brand essence and boosted our sales significantly."
                  </p>
                  <div className="text-primary font-semibold">- Emily Davis, Marketing Director</div>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "Professional, creative, and delivered on time. The video quality is outstanding and our customers
                    love it."
                  </p>
                  <div className="text-secondary font-semibold">- James Wilson, Business Owner</div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-card p-8 rounded-2xl border border-border shadow-sm">
              <h2 className="text-3xl font-bold mb-4 text-card-foreground">Ready to Tell Your Story?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's create compelling video content that engages your audience and drives results.
              </p>
              <Link href="/contact">
                <button className="bg-primary text-primary-foreground font-semibold py-4 px-8 rounded-xl hover:bg-primary/90 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 mx-auto shadow-lg">
                  Start Your Video Project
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
