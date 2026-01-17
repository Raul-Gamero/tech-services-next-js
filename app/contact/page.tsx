"use client"

import type React from "react"
import { useState } from "react"
import { MapPin, Mail, Phone, MessageSquare, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"
import Header from "@/components/header"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    package: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"success" | "error" | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    console.log("Form submitted:", formData)
    // Replace with actual API call
    // For demo purposes, we'll assume success
    setSubmitStatus("success")
    setFormData({ name: "", email: "", company: "", package: "", message: "" })
    setIsSubmitting(false)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const contactDetails = [
    {
      icon: MapPin,
      title: "Our Headquarters",
      lines: ["504 B, Pinto Pony Dr,", "Ashland, MO 65010"],
      color: "text-primary",
    },
    {
      icon: Mail,
      title: "Email Us",
      lines: ["General Inquiries: support@technoservicesdigital.com", "Support: support@technoservicesdigital.com"],
      color: "text-secondary",
    },
    {
      icon: Phone,
      title: "Call Us",
      lines: ["Main Office: +1 (573) 489-9031", "Sales: +1 (573) 797-6612"],
      color: "text-primary",
    },
  ]

  return (
    <>
      <Header />
      <main className="bg-background text-foreground min-h-screen">
        <div className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-background to-primary/5">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/10 rounded-full animate-pulse"></div>
          <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-secondary/10 rounded-full animate-pulse delay-500"></div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center mb-20">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-foreground">Let's Connect</h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                We're here to answer your questions, discuss your projects, and explore how Tech Services LLC can
                elevate your business.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-12 items-start">
              {/* Contact Information Column */}
              <div className="lg:col-span-5 space-y-8">
                <h2 className="text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-6">
                  Reach Out Directly
                </h2>
                {contactDetails.map((detail, index) => (
                  <div key={index} className="flex items-start space-x-6 group">
                    <div
                      className={`p-4 bg-card border border-border rounded-xl group-hover:shadow-md transition-all duration-300 transform group-hover:scale-110`}
                    >
                      <detail.icon className={`h-8 w-8 ${detail.color}`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">{detail.title}</h3>
                      {detail.lines.map((line, i) => (
                        <p key={i} className="text-muted-foreground text-lg">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="mt-12 pt-8 border-t border-border">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Proud Member</h3>
                  <Image
                    src="/images/chamber-logo.png"
                    alt="Southern Boone County Chamber of Commerce"
                    width={240}
                    height={120}
                    className="h-auto w-60 opacity-80 hover:opacity-100 transition-opacity"
                  />
                </div>
              </div>

              {/* Contact Form Column */}
              <div className="lg:col-span-7 bg-card border border-border p-8 md:p-12 rounded-3xl shadow-lg">
                <h2 className="text-3xl font-semibold text-foreground mb-8 flex items-center">
                  <MessageSquare className="h-8 w-8 mr-3 text-secondary" />
                  Send Us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <InputGroup>
                      <Label htmlFor="name">Full Name *</Label>
                      <StyledInput
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => handleInputChange("name", e.target.value)}
                        placeholder="e.g., Jane Doe"
                      />
                    </InputGroup>
                    <InputGroup>
                      <Label htmlFor="email">Email Address *</Label>
                      <StyledInput
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        placeholder="you@company.com"
                      />
                    </InputGroup>
                  </div>
                  <InputGroup>
                    <Label htmlFor="company">Company Name</Label>
                    <StyledInput
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => handleInputChange("company", e.target.value)}
                      placeholder="Your Company Inc."
                    />
                  </InputGroup>
                  <InputGroup>
                    <Label htmlFor="package">Service/Package Interest</Label>
                    <StyledSelect
                      onValueChange={(value) => handleInputChange("package", value)}
                      value={formData.package}
                    >
                      <SelectTrigger className="w-full bg-background border-border text-foreground placeholder:text-muted-foreground focus:ring-primary focus:border-primary h-12 text-base">
                        <SelectValue placeholder="Select a service or package" />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border text-foreground">
                        <SelectItem value="standard" className="hover:bg-primary/10">
                          Standard Package
                        </SelectItem>
                        <SelectItem value="premium" className="hover:bg-secondary/10">
                          Premium Package
                        </SelectItem>
                        <SelectItem value="ai-integration" className="hover:bg-primary/10">
                          AI Integration
                        </SelectItem>
                        <SelectItem value="custom" className="hover:bg-secondary/10">
                          Custom Solution
                        </SelectItem>
                        <SelectItem value="consultation" className="hover:bg-primary/10">
                          Free Consultation
                        </SelectItem>
                      </SelectContent>
                    </StyledSelect>
                  </InputGroup>
                  <InputGroup>
                    <Label htmlFor="message">Your Message *</Label>
                    <StyledTextarea
                      id="message"
                      required
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      placeholder="Tell us how we can help..."
                      rows={5}
                    />
                  </InputGroup>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold py-3 px-6 rounded-lg text-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center group h-14"
                  >
                    {isSubmitting ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Submitting...
                      </>
                    ) : (
                      <>
                        Send Your Inquiry
                        <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </Button>
                  {submitStatus === "success" && (
                    <p className="text-center text-primary mt-4">Message sent successfully! We'll be in touch soon.</p>
                  )}
                  {submitStatus === "error" && (
                    <p className="text-center text-destructive mt-4">Something went wrong. Please try again.</p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
    
  )
}

// Helper components for styling form elements
const InputGroup: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="space-y-2">{children}</div>
)

const Label: React.FC<React.LabelHTMLAttributes<HTMLLabelElement>> = (props) => (
  <label {...props} className={`block text-sm font-medium text-foreground ${props.className || ""}`} />
)

const StyledInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <Input
    {...props}
    className={`w-full bg-background border-border text-foreground placeholder:text-muted-foreground focus:ring-primary focus:border-primary h-12 text-base rounded-lg px-4 ${props.className || ""}`}
  />
)

const StyledTextarea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
  <Textarea
    {...props}
    className={`w-full bg-background border-border text-foreground placeholder:text-muted-foreground focus:ring-primary focus:border-primary text-base rounded-lg p-4 ${props.className || ""}`}
  />
)

// Re-using Select components from shadcn/ui, but could be styled further if needed
const StyledSelect = Select
