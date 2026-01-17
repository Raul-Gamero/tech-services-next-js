import Header from "@/components/header"
import Image from "next/image"
import { Smartphone, Zap, Users, Star, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function MobileAppDevelopmentPage() {
  return (
    <>
      <Header />
      <main className="bg-background text-foreground min-h-screen">
        <div className="pt-32 pb-24">
          <div className="container mx-auto px-4">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-xl bg-primary mb-6 shadow-lg">
                <Smartphone className="h-8 w-8 text-primary-foreground" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">Mobile App Development</h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Create innovative mobile applications that engage users and drive business growth across iOS and Android
                platforms.
              </p>
            </div>

            {/* Hero Image */}
            <div className="relative w-full h-96 mb-16 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=600&fit=crop&crop=center"
                alt="Mobile App Development"
                layout="fill"
                objectFit="cover"
                className="rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-2xl"></div>
            </div>

            {/* Benefits Section */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-primary">
                Why Mobile Apps Drive Success
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Users className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Direct User Access</h3>
                  <p className="text-muted-foreground">
                    Reach customers directly on their mobile devices with push notifications and instant access.
                  </p>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Zap className="h-12 w-12 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Enhanced Performance</h3>
                  <p className="text-muted-foreground">
                    Native apps deliver superior performance and user experience compared to web applications.
                  </p>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Star className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Brand Loyalty</h3>
                  <p className="text-muted-foreground">
                    Build stronger customer relationships with personalized mobile experiences.
                  </p>
                </div>
              </div>
            </div>

            {/* Our Expertise */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Mobile Development Expertise</h2>
              <div className="bg-card border border-border p-8 rounded-2xl shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-primary">Development Services</h3>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Native iOS and Android app development</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Cross-platform development with React Native</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>UI/UX design and user experience optimization</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>App Store optimization and deployment</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Backend integration and API development</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-secondary">Development Process</h3>
                    <div className="space-y-4">
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg">Strategy & Planning</h4>
                        <p className="text-muted-foreground">
                          Define app requirements, target audience, and technical architecture.
                        </p>
                      </div>
                      <div className="border-l-4 border-secondary pl-4">
                        <h4 className="font-semibold text-lg">Design & Development</h4>
                        <p className="text-muted-foreground">
                          Create intuitive designs and develop robust, scalable mobile applications.
                        </p>
                      </div>
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg">Testing & Launch</h4>
                        <p className="text-muted-foreground">
                          Comprehensive testing and smooth deployment to app stores.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Client Testimonials */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">App Success Stories</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "The mobile app they developed transformed our business. User engagement increased by 250% and
                    revenue grew significantly."
                  </p>
                  <div className="text-primary font-semibold">- Maria Gonzalez, Product Manager</div>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "Exceptional quality and attention to detail. The app works flawlessly across all devices and
                    platforms."
                  </p>
                  <div className="text-secondary font-semibold">- Kevin Lee, Startup Founder</div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-card border border-border p-8 rounded-2xl shadow-sm">
              <h2 className="text-3xl font-bold mb-4">Ready to Build Your Mobile App?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's create a mobile application that engages users and drives your business forward.
              </p>
              <Link href="/contact">
                <button className="bg-primary text-primary-foreground font-semibold py-4 px-8 rounded-xl hover:bg-primary/90 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 mx-auto">
                  Start Your App Project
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
