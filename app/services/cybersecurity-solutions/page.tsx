import Header from "@/components/header"
import Image from "next/image"
import { Shield, Lock, Eye, AlertTriangle, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function CybersecuritySolutionsPage() {
  return (
    <>
      <Header />
      <main className="bg-background text-foreground min-h-screen">
        <div className="pt-32 pb-24">
          <div className="container mx-auto px-4">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-xl bg-primary mb-6 shadow-lg">
                <Shield className="h-8 w-8 text-primary-foreground" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight">Cybersecurity Solutions</h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Protect your digital assets with comprehensive cybersecurity solutions that safeguard your business from
                evolving threats.
              </p>
            </div>

            {/* Hero Image */}
            <div className="relative w-full h-96 mb-16 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&h=600&fit=crop&crop=center"
                alt="Cybersecurity Protection"
                layout="fill"
                objectFit="cover"
                className="rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-2xl"></div>
            </div>

            {/* Benefits Section */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Why Cybersecurity is Critical
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Lock className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Data Protection</h3>
                  <p className="text-muted-foreground">
                    Safeguard sensitive business and customer data from unauthorized access and breaches.
                  </p>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <Eye className="h-12 w-12 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Threat Detection</h3>
                  <p className="text-muted-foreground">
                    Advanced monitoring systems that identify and respond to threats in real-time.
                  </p>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <AlertTriangle className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Risk Mitigation</h3>
                  <p className="text-muted-foreground">
                    Proactive measures to minimize vulnerabilities and prevent costly security incidents.
                  </p>
                </div>
              </div>
            </div>

            {/* Our Expertise */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Cybersecurity Expertise</h2>
              <div className="bg-card border border-border p-8 rounded-2xl shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-primary">Security Services</h3>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Comprehensive security assessments and audits</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Network security and firewall configuration</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Endpoint protection and device management</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Data encryption and backup solutions</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>Employee security training and awareness</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-secondary">Security Process</h3>
                    <div className="space-y-4">
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg">Security Assessment</h4>
                        <p className="text-muted-foreground">
                          Comprehensive evaluation of your current security posture and vulnerabilities.
                        </p>
                      </div>
                      <div className="border-l-4 border-secondary pl-4">
                        <h4 className="font-semibold text-lg">Implementation</h4>
                        <p className="text-muted-foreground">
                          Deploy robust security measures tailored to your business needs.
                        </p>
                      </div>
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg">Monitoring & Response</h4>
                        <p className="text-muted-foreground">
                          24/7 monitoring with rapid incident response and threat mitigation.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Client Testimonials */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Security Success Stories</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "Their cybersecurity solutions gave us peace of mind. We've had zero security incidents since
                    implementation."
                  </p>
                  <div className="text-primary font-semibold">- Patricia Williams, IT Director</div>
                </div>
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "Professional, thorough, and proactive. They identified vulnerabilities we didn't even know
                    existed."
                  </p>
                  <div className="text-secondary font-semibold">- Thomas Anderson, CEO</div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-card border border-border p-8 rounded-2xl shadow-sm">
              <h2 className="text-3xl font-bold mb-4">Secure Your Business Today</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Don't wait for a security breach. Protect your business with our comprehensive cybersecurity solutions.
              </p>
              <Link href="/contact">
                <button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-4 px-8 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 mx-auto">
                  Secure Your Business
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
