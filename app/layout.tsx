import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import Footer from "@/components/footer"
import "./globals.css"

export const metadata: Metadata = {
  title: "v0 App",
  description: "Created with v0",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
        <script
          async
          src="https://hiq22obmbzdrre5bwl34koio.agents.do-ai.run/static/chatbot/widget.js"
          data-agent-id="432c2b45-1d14-11f0-bf8f-4e013e2ddde4"
          data-chatbot-id="Rolg2akGZJz74NrrjDFjCH8v3whvkQM6"
          data-name="Tech Services AI"
          data-primary-color="#00AEEF"     
          data-secondary-color="#4A00E0"
          data-button-background-color="#0061EB"
          data-starting-message="Hello! 👋 How can I assist you with your digital services today?"
          data-logo="https://i.postimg.cc/nrPX1f3X/tiger-icon.png"
        />
      </head>
      <body>
        {children}
        <Footer />
      </body>
    </html>
  )
}
