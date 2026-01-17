import Header from "@/components/header"
import Image from "next/image"
import { Globe, Edit, Users, Zap, CheckCircle, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function CMSPlatformSolutionsPage() {
  return (
    <>
      <Header />
      <main className="bg-background text-foreground min-h-screen">
        <div className="pt-32 pb-24">
          <div className="container mx-auto px-4">
            {/* Hero Section */}
            <div className="text-center mb-16">
              <div className="inline-flex p-4 rounded-xl bg-primary mb-6 shadow-lg">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 tracking-tight text-foreground">
                CMS & Platform Solutions
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Empower your team with powerful content management systems and platforms that make managing your digital
                presence effortless.
              </p>
            </div>

            {/* Hero Image */}
            <div className="relative w-full h-96 mb-16 rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1200&h=600&fit=crop&crop=center"
                alt="Content Management System Interface"
                layout="fill"
                objectFit="cover"
                className="rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent rounded-2xl"></div>
            </div>

            {/* Benefits Section */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Why Choose Professional CMS Solutions?
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <Edit className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-foreground">Easy Content Management</h3>
                  <p className="text-muted-foreground">
                    Update your website content easily without technical knowledge or coding skills.
                  </p>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <Users className="h-12 w-12 text-secondary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-foreground">Multi-User Collaboration</h3>
                  <p className="text-muted-foreground">
                    Enable team collaboration with role-based access and workflow management.
                  </p>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <Zap className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-foreground">Scalable Architecture</h3>
                  <p className="text-muted-foreground">
                    Platforms that grow with your business and handle increasing content demands.
                  </p>
                </div>
              </div>
            </div>

            {/* Our Expertise */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Our CMS Expertise</h2>
              <div className="bg-card p-8 rounded-2xl border border-border shadow-sm">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-primary">Platform Services</h3>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-foreground">WordPress, Drupal, and custom CMS development</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-foreground">E-commerce platform integration and customization</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-foreground">Headless CMS and API-first architectures</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-foreground">Content migration and platform transitions</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-foreground">Performance optimization and security hardening</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-6 text-secondary">Implementation Process</h3>
                    <div className="space-y-4">
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-foreground">Requirements Analysis</h4>
                        <p className="text-muted-foreground">
                          Understand your content needs and workflow requirements.
                        </p>
                      </div>
                      <div className="border-l-4 border-secondary pl-4">
                        <h4 className="font-semibold text-lg text-foreground">Platform Setup</h4>
                        <p className="text-muted-foreground">
                          Configure and customize the CMS to match your specific needs.
                        </p>
                      </div>
                      <div className="border-l-4 border-primary pl-4">
                        <h4 className="font-semibold text-lg text-foreground">Training & Support</h4>
                        <p className="text-muted-foreground">
                          Comprehensive training and ongoing support for your team.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Client Testimonials */}
            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">CMS Success Stories</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "The CMS they implemented made content management so much easier. Our team can now update the
                    website instantly."
                  </p>
                  <div className="text-primary font-semibold">- Michelle Brown, Content Manager</div>
                </div>
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
                  <p className="text-muted-foreground mb-4 italic">
                    "Migrating to the new platform was seamless. The performance improvements have been remarkable."
                  </p>
                  <div className="text-secondary font-semibold">- Ryan Cooper, IT Manager</div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-card p-8 rounded-2xl border border-border shadow-sm">
              <h2 className="text-3xl font-bold mb-4 text-foreground">Ready to Streamline Your Content Management?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Let's implement a CMS solution that empowers your team and grows with your business.
              </p>
              <Link href="/contact">
                <button className="bg-gradient-to-r from-primary to-secondary text-white font-semibold py-4 px-8 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 mx-auto">
                  Start Your CMS Project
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
