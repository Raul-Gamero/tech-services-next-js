import Header from "@/components/header"
import Image from "next/image"
import { Code, Smartphone, Zap, Shield, CheckCircle } from "lucide-react"

export default function WebDevelopmentPage() {
  return (
    <>
      <Header />
      <main className="bg-background text-foreground">
        <div className="pt-32 pb-16">
          <div className="container mx-auto px-4">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-primary to-secondary mb-6 shadow-lg">
                <Code className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight text-foreground">
                Web Development Excellence
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Build powerful, scalable web applications that deliver exceptional user experiences and drive business
                growth.
              </p>
            </div>

            {/* Hero Image */}
            <div className="relative w-full h-96 mb-16 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=600&fit=crop&crop=center"
                alt="Web Development Code"
                layout="fill"
                objectFit="cover"
                className="rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-2xl"></div>
            </div>

            {/* Benefits Section */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Why Choose Professional Web Development?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Smartphone className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Responsive Design</h3>
                  <p className="text-muted-foreground">
                    Ensure perfect functionality across all devices with mobile-first responsive design.
                  </p>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Zap className="h-12 w-12 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Lightning Fast</h3>
                  <p className="text-muted-foreground">
                    Optimized performance with fast loading times that keep users engaged.
                  </p>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Shield className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Secure & Scalable</h3>
                  <p className="text-muted-foreground">
                    Built with security best practices and designed to grow with your business.
                  </p>
                </div>
              </div>
            </div>

            {/* Our Expertise */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
                Our Development Expertise
              </h2>
              <div className="bg-card border border-border p-8 rounded-2xl shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-primary">Technologies We Master</h3>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-secondary mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">React, Next.js, and modern JavaScript frameworks</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-secondary mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Node.js, Python, and robust backend solutions</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-secondary mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Database design and API development</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-secondary mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Cloud deployment and DevOps practices</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-secondary mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">E-commerce and custom web applications</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-secondary">Development Process</h3>
                    <div className="space-y-4">
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Planning & Architecture</h4>
                        <p className="text-muted-foreground">
                          Detailed project planning and technical architecture design.
                        </p>
                      </div>
                      <div className="border-l-4 border-secondary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Development & Testing</h4>
                        <p className="text-muted-foreground">
                          Agile development with continuous testing and quality assurance.
                        </p>
                      </div>
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Deployment & Support</h4>
                        <p className="text-muted-foreground">
                          Seamless deployment with ongoing maintenance and support.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Client Testimonials */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">What Our Clients Say</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "The web application they built for us is incredibly fast and user-friendly. Our customers love the
                    new experience."
                  </p>
                  <div className="text-primary font-semibold">- Jennifer Walsh, Product Manager</div>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "Professional, reliable, and delivered exactly what we needed. The code quality is exceptional and
                    well-documented."
                  </p>
                  <div className="text-secondary font-semibold">- Robert Kim, CTO</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
