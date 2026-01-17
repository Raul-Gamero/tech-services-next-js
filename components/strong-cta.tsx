"use client"

import { Button } from "@/components/ui/button"
import { CalendarCheck, ArrowRight, Zap } from "lucide-react"
import Link from "next/link"

export function StrongCTA() {
  return (
    <section className="py-24 bg-gradient-to-r from-card via-muted to-background text-foreground relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20"></div>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, hsl(var(--primary) / 0.1) 1px, transparent 1px), radial-gradient(circle at 75% 75%, hsl(var(--secondary) / 0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center animate-on-scroll opacity-0 translate-y-8 transition-all duration-800">
          <Zap className="h-16 w-16 text-primary mx-auto mb-6" />
          <h2 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-foreground">
            Ready to Ignite Your Growth?
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent mt-2">
              Partner with Tech Services LLC.
            </span>
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
            Don't let your competition dictate the pace. Seize the future with our transformative tech solutions and
            expert guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold transform hover:scale-105 transition-all duration-300 group text-lg px-10 py-4 shadow-xl"
              asChild
            >
              <Link href="/contact?subject=FreeConsultationCTA">
                <CalendarCheck className="mr-3 h-6 w-6 group-hover:rotate-12 transition-transform" />
                Book Free Consultation
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <div className="text-muted-foreground text-sm font-medium">
              ✓ No obligation ✓ Expert advice ✓ Future-proof strategies
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 pt-16 border-t border-border">
            {[
              { value: "500+", label: "Projects Delivered" },
              { value: "100%", label: "Client Satisfaction" },
              { value: "24/7", label: "Dedicated Support" },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-4 rounded-lg hover:bg-card/50 transition-colors">
                <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default StrongCTA
