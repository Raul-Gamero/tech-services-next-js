"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, ArrowLeft, Mail } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 flex items-center justify-center">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="backdrop-blur-sm bg-white/10 rounded-2xl border border-white/20 p-8 md:p-12">
            {/* 404 Number */}
            <div className="text-8xl md:text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-4">
              404
            </div>

            {/* Error Message */}
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">Page Not Found</h1>

            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              Oops! The page you're looking for seems to have wandered off into the digital void. Don't worry, even the
              best technology sometimes takes unexpected detours.
            </p>

            {/* Navigation Options */}
            <div className="space-y-4 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Link href="/">
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105">
                    <Home className="w-5 h-5 mr-2" />
                    Back to Home
                  </Button>
                </Link>

                <Button
                  onClick={() => window.history.back()}
                  variant="outline"
                  className="w-full border-white/20 text-white hover:bg-white/10 font-semibold py-3 px-6 rounded-lg transition-all duration-300"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  Go Back
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div className="border-t border-white/20 pt-8">
              <h3 className="text-xl font-semibold text-white mb-4">Popular Pages</h3>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-white transition-colors duration-300 p-2 rounded-lg hover:bg-white/5"
                >
                  About Us
                </Link>
                <Link
                  href="/services"
                  className="text-gray-300 hover:text-white transition-colors duration-300 p-2 rounded-lg hover:bg-white/5"
                >
                  Services
                </Link>
                <Link
                  href="/packages"
                  className="text-gray-300 hover:text-white transition-colors duration-300 p-2 rounded-lg hover:bg-white/5"
                >
                  Packages
                </Link>
                <Link
                  href="/contact"
                  className="text-gray-300 hover:text-white transition-colors duration-300 p-2 rounded-lg hover:bg-white/5"
                >
                  Contact
                </Link>
              </div>
            </div>

            {/* Contact Section */}
            <div className="mt-8 p-4 bg-white/5 rounded-lg">
              <p className="text-gray-300 mb-2">Still can't find what you're looking for?</p>
              <Link href="/contact">
                <Button variant="ghost" className="text-blue-300 hover:text-blue-200 hover:bg-white/5">
                  <Mail className="w-4 h-4 mr-2" />
                  Contact Our Support Team
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
