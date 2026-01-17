import Header from "@/components/header"
import Image from "next/image"
import { Search, TrendingUp, Target, BarChart, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function SEOOptimizationPage() {
  return (
    <>
      <Header />
      <main className="bg-background text-foreground min-h-screen">
        <div className="pt-32 pb-24">
          <div className="container mx-auto px-4">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-xl bg-primary mb-6 shadow-lg">
                <Search className="h-8 w-8 text-primary-foreground" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                SEO Optimization Excellence
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Dominate search results and drive organic traffic with proven SEO strategies that deliver long-term
                growth.
              </p>
            </div>

            {/* Hero Image */}
            <div className="relative w-full h-96 mb-16 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1562577309-2592ab84b1bc?w=1200&h=600&fit=crop&crop=center"
                alt="SEO Analytics and Optimization"
                layout="fill"
                objectFit="cover"
                className="rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-2xl"></div>
            </div>

            {/* Benefits Section */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Why SEO is Essential for Your Business
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <TrendingUp className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Increased Visibility</h3>
                  <p className="text-muted-foreground">
                    Rank higher in search results and get discovered by customers actively searching for your services.
                  </p>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <Target className="h-12 w-12 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Targeted Traffic</h3>
                  <p className="text-muted-foreground">
                    Attract qualified leads who are ready to convert with strategic keyword targeting.
                  </p>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <BarChart className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Long-term ROI</h3>
                  <p className="text-muted-foreground">
                    Build sustainable organic traffic that continues to deliver results over time.
                  </p>
                </div>
              </div>
            </div>

            {/* Our Expertise */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our SEO Expertise</h2>
              <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-primary">SEO Services</h3>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Comprehensive keyword research and analysis</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">On-page optimization and technical SEO</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Content strategy and optimization</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Link building and authority development</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Local SEO and Google My Business optimization</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-secondary">Our SEO Process</h3>
                    <div className="space-y-4">
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">SEO Audit & Analysis</h4>
                        <p className="text-muted-foreground">
                          Comprehensive analysis of your current SEO performance and opportunities.
                        </p>
                      </div>
                      <div className="border-l-4 border-secondary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Strategy Implementation</h4>
                        <p className="text-muted-foreground">
                          Execute targeted optimizations based on data-driven insights.
                        </p>
                      </div>
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Monitor & Optimize</h4>
                        <p className="text-muted-foreground">
                          Continuous monitoring and refinement for sustained growth.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Client Testimonials */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">SEO Success Stories</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "Our organic traffic increased by 400% in just 6 months. We're now ranking #1 for our most important
                    keywords."
                  </p>
                  <div className="text-primary font-semibold">- Amanda Foster, Business Owner</div>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "The SEO strategy they implemented transformed our online visibility. We're getting more qualified
                    leads than ever."
                  </p>
                  <div className="text-secondary font-semibold">- Carlos Martinez, Marketing Director</div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-card p-8 rounded-2xl border border-border shadow-sm">
              <h2 className="text-3xl font-bold mb-4 text-card-foreground">Ready to Dominate Search Results?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's boost your search rankings and drive more organic traffic to your business.
              </p>
              <Link href="/contact">
                <button className="bg-primary text-primary-foreground font-semibold py-4 px-8 rounded-xl hover:bg-primary/90 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 mx-auto">
                  Boost Your Rankings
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
