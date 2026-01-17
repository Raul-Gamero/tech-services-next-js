"use client"

import { Facebook, Linkedin, Instagram, Mail, Phone, MapPin, Youtube, MessageCircle } from "lucide-react"
import Image from "next/image"
import TikTokIcon from "./TikTokIcon"

export default function Footer() {
  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: TikTokIcon, href: "#", label: "TikTok" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ]

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Packages", href: "#packages" },
    { name: "Contact", href: "#contact" },
  ]

  const services = ["AI Integration"]

  return (
    <footer className="bg-gradient-to-br from-card via-muted to-background text-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <Image
                src="/images/company-logo-globe.png"
                alt="Tech Services LLC"
                width={40}
                height={40}
                className="w-10 h-10"
              />
              <div className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Tech Services LLC
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              Think Big and We'll Make It Bigger. Transforming businesses through innovative technology solutions.
            </p>

            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>{"support@technoservicesdigital.com"}</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+1 (573) 489-9031</span>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Ashland, MO 65010</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-foreground">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200 hover:translate-x-1 transform inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Partners */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-foreground">Our Partners</h3>
            <div className="mb-4">
              <Image
                src="/images/chamber-logo.png"
                alt="Southern Boone County Chamber of Commerce"
                width={180}
                height={90}
                className="h-auto w-45 opacity-80 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>

          {/* Services */}
          

          {/* Social & WhatsApp CTA */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-foreground">Stay Connected</h3>

            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social) => {
                const IconComponent = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="p-2 bg-card/50 border border-border rounded-lg hover:bg-card transition-all duration-200 transform hover:scale-110"
                    aria-label={social.label}
                  >
                    <IconComponent className="h-5 w-5 text-muted-foreground" />
                  </a>
                )
              })}
            </div>

            <div className="bg-card/80 border border-border rounded-2xl p-4">
              <h4 className="font-semibold mb-3 text-foreground">Need Help?</h4>
              <p className="text-sm text-muted-foreground mb-4">Get instant support and start your project today!</p>
              <a
                href="https://wa.me/15734899031"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full px-4 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-all duration-200 transform hover:scale-105 shadow-md"
              >
                <MessageCircle className="h-5 w-5" />
                <span className="font-medium">Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-muted-foreground text-sm">© 2024 Tech Services LLC. All rights reserved.</div>

            <div className="flex space-x-6 text-sm">
              <a href="/terms" className="text-muted-foreground hover:text-foreground transition-colors">
                Terms & Conditions
              </a>
              <a href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="/cookies" className="text-muted-foreground hover:text-foreground transition-colors">
                Cookies Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
