import Header from "@/components/header"
import Image from "next/image"
import { BarChart, Users, TrendingUp, Target, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function DigitalMarketingPage() {
  return (
    <>
      <Header />
      <main className="bg-background text-foreground min-h-screen">
        <div className="pt-32 pb-24">
          <div className="container mx-auto px-4">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-primary to-secondary mb-6 shadow-lg">
                <BarChart className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight text-foreground">
                Digital Marketing Excellence
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Transform your online presence with data-driven marketing strategies that deliver measurable results and
                sustainable growth.
              </p>
            </div>

            {/* Hero Image */}
            <div className="relative w-full h-96 mb-16 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=600&fit=crop&crop=center"
                alt="Digital Marketing Analytics Dashboard"
                layout="fill"
                objectFit="cover"
                className="rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-2xl"></div>
            </div>

            {/* Benefits Section */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Why Choose Our Digital Marketing Services?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Users className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Targeted Audience Reach</h3>
                  <p className="text-muted-foreground">
                    Precisely target your ideal customers with advanced demographic and behavioral targeting techniques.
                  </p>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <TrendingUp className="h-12 w-12 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Measurable ROI</h3>
                  <p className="text-muted-foreground">
                    Track every dollar spent with comprehensive analytics and detailed performance reporting.
                  </p>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Target className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Multi-Channel Strategy</h3>
                  <p className="text-muted-foreground">
                    Leverage social media, search engines, email, and content marketing for maximum impact.
                  </p>
                </div>
              </div>
            </div>

            {/* Our Expertise */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
                Our Digital Marketing Expertise
              </h2>
              <div className="bg-card border border-border p-8 rounded-2xl shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-primary">What We Deliver</h3>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">
                          Comprehensive market research and competitor analysis
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Custom content creation and campaign development</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">
                          Advanced PPC and social media advertising management
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Email marketing automation and lead nurturing</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Real-time analytics and performance optimization</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-secondary">Our Proven Process</h3>
                    <div className="space-y-4">
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Strategy Development</h4>
                        <p className="text-muted-foreground">
                          We analyze your business goals and create a tailored marketing strategy.
                        </p>
                      </div>
                      <div className="border-l-4 border-secondary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Campaign Execution</h4>
                        <p className="text-muted-foreground">
                          Launch multi-channel campaigns with precision targeting and compelling content.
                        </p>
                      </div>
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Optimization & Growth</h4>
                        <p className="text-muted-foreground">
                          Continuously refine campaigns based on data insights for maximum ROI.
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
                    "Their digital marketing expertise transformed our online presence. We saw a 300% increase in
                    qualified leads within the first quarter."
                  </p>
                  <div className="text-primary font-semibold">- Sarah Johnson, CEO</div>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "The ROI on our marketing spend has never been better. Their data-driven approach delivers real
                    results."
                  </p>
                  <div className="text-secondary font-semibold">- Michael Chen, Marketing Director</div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-card border border-border p-8 rounded-2xl shadow-sm">
              <h2 className="text-3xl font-bold mb-4 text-card-foreground">Ready to Accelerate Your Growth?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's create a digital marketing strategy that drives real results for your business.
              </p>
              <Link href="/contact">
                <button className="bg-gradient-to-r from-primary to-secondary text-white font-semibold py-4 px-8 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 mx-auto">
                  Get Started Today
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
