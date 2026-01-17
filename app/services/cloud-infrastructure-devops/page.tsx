import Header from "@/components/header"
import Image from "next/image"
import { Cloud, Server, Zap, Shield, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function CloudInfrastructureDevOpsPage() {
  return (
    <>
      <Header />
      <main className="bg-background text-foreground min-h-screen">
        <div className="pt-32 pb-24">
          <div className="container mx-auto px-4">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-xl bg-primary mb-6 shadow-lg">
                <Cloud className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Cloud Infrastructure & DevOps
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Build scalable, reliable cloud infrastructure with automated deployment pipelines that accelerate your
                development lifecycle.
              </p>
            </div>

            {/* Hero Image */}
            <div className="relative w-full h-96 mb-16 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&h=600&fit=crop&crop=center"
                alt="Cloud Infrastructure and DevOps"
                layout="fill"
                objectFit="cover"
                className="rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-2xl"></div>
            </div>

            {/* Benefits Section */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Why Cloud Infrastructure & DevOps Matter
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <Server className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Scalable Infrastructure</h3>
                  <p className="text-muted-foreground">
                    Automatically scale resources up or down based on demand without manual intervention.
                  </p>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <Zap className="h-12 w-12 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Faster Deployments</h3>
                  <p className="text-muted-foreground">
                    Automated CI/CD pipelines that reduce deployment time from hours to minutes.
                  </p>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <Shield className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground">Enhanced Reliability</h3>
                  <p className="text-muted-foreground">
                    Built-in redundancy and monitoring for maximum uptime and performance.
                  </p>
                </div>
              </div>
            </div>

            {/* Our Expertise */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
                Our Cloud & DevOps Expertise
              </h2>
              <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-primary">Infrastructure Services</h3>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">AWS, Azure, and Google Cloud platform setup</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Containerization with Docker and Kubernetes</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Infrastructure as Code with Terraform</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">CI/CD pipeline automation and optimization</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-card-foreground">Monitoring, logging, and alerting systems</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-secondary">Implementation Process</h3>
                    <div className="space-y-4">
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Infrastructure Assessment</h4>
                        <p className="text-muted-foreground">
                          Evaluate current infrastructure and identify optimization opportunities.
                        </p>
                      </div>
                      <div className="border-l-4 border-secondary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Cloud Migration</h4>
                        <p className="text-muted-foreground">
                          Seamless migration to cloud platforms with minimal downtime.
                        </p>
                      </div>
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-card-foreground">Automation & Monitoring</h4>
                        <p className="text-muted-foreground">
                          Implement automated processes and comprehensive monitoring.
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
                Cloud Success Stories
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "Our deployment time went from 2 hours to 5 minutes. The cloud infrastructure they built is
                    incredibly reliable."
                  </p>
                  <div className="text-primary font-semibold">- Jason Miller, DevOps Lead</div>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "The automated scaling saved us thousands in infrastructure costs while improving performance
                    significantly."
                  </p>
                  <div className="text-secondary font-semibold">- Nicole Adams, CTO</div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-card p-8 rounded-2xl border border-border shadow-sm">
              <h2 className="text-3xl font-bold mb-4 text-card-foreground">Ready to Modernize Your Infrastructure?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's build scalable cloud infrastructure that accelerates your development and reduces costs.
              </p>
              <Link href="/contact">
                <button className="bg-primary hover:bg-primary/90 text-white font-semibold py-4 px-8 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 mx-auto">
                  Start Your Cloud Journey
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
