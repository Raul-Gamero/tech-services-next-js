import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms and Conditions | Tech Services LLC",
  description: "Terms and conditions for using Tech Services LLC website and services.",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl border p-8 md:p-12 shadow-lg">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Terms and Conditions
            </h1>

            <div className="text-foreground space-y-8">
              <div className="text-center text-muted-foreground mb-8">
                <p>Last updated: {new Date().toLocaleDateString()}</p>
              </div>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">1. Acceptance of Terms</h2>
                <p className="leading-relaxed text-foreground">
                  By accessing and using the Tech Services LLC website and services, you accept and agree to be bound by
                  the terms and provision of this agreement. If you do not agree to abide by the above, please do not
                  use this service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">2. Services Description</h2>
                <p className="leading-relaxed mb-4 text-foreground">
                  Tech Services LLC provides technology consulting, software development, digital marketing, and related
                  professional services. Our services include but are not limited to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4 text-foreground">
                  <li>Custom software development and web applications</li>
                  <li>Digital marketing and SEO optimization</li>
                  <li>Cloud infrastructure and DevOps solutions</li>
                  <li>Data analytics and business intelligence</li>
                  <li>Cybersecurity consulting and implementation</li>
                  <li>Technology consulting and strategic planning</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">3. User Responsibilities</h2>
                <p className="leading-relaxed mb-4 text-foreground">As a user of our services, you agree to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4 text-foreground">
                  <li>Provide accurate and complete information when requested</li>
                  <li>Maintain the confidentiality of your account credentials</li>
                  <li>Use our services in compliance with all applicable laws and regulations</li>
                  <li>Not engage in any activity that could harm our systems or other users</li>
                  <li>Respect intellectual property rights of Tech Services LLC and third parties</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">4. Intellectual Property</h2>
                <p className="leading-relaxed text-foreground">
                  All content, materials, and intellectual property on this website and in our services are owned by
                  Tech Services LLC or our licensors. You may not reproduce, distribute, modify, or create derivative
                  works without our express written permission. Custom work developed specifically for clients remains
                  the property of the client upon full payment.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">5. Payment Terms</h2>
                <p className="leading-relaxed text-foreground">
                  Payment terms are specified in individual service agreements. Generally, payments are due within 30
                  days of invoice date unless otherwise agreed. Late payments may incur additional fees. We reserve the
                  right to suspend services for overdue accounts.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">6. Limitation of Liability</h2>
                <p className="leading-relaxed text-foreground">
                  Tech Services LLC shall not be liable for any indirect, incidental, special, consequential, or
                  punitive damages, including without limitation, loss of profits, data, use, goodwill, or other
                  intangible losses, resulting from your use of our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">7. Confidentiality</h2>
                <p className="leading-relaxed text-foreground">
                  We maintain strict confidentiality regarding all client information and project details. We will not
                  disclose confidential information to third parties without explicit consent, except as required by
                  law.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">8. Termination</h2>
                <p className="leading-relaxed text-foreground">
                  Either party may terminate services with appropriate notice as specified in individual service
                  agreements. Upon termination, all outstanding payments become immediately due, and access to our
                  services will be discontinued.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">9. Governing Law</h2>
                <p className="leading-relaxed text-foreground">
                  These terms shall be governed by and construed in accordance with the laws of the State of Missouri,
                  United States, without regard to its conflict of law provisions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">10. Changes to Terms</h2>
                <p className="leading-relaxed text-foreground">
                  We reserve the right to modify these terms at any time. Changes will be effective immediately upon
                  posting on our website. Your continued use of our services constitutes acceptance of any changes.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">11. Contact Information</h2>
                <p className="leading-relaxed text-foreground">
                  If you have any questions about these Terms and Conditions, please contact us at:
                </p>
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <p className="text-foreground">
                    <strong>Tech Services LLC</strong>
                  </p>
                  <p className="text-foreground">Email: legal@techservicesllc.com</p>
                  <p className="text-foreground">Phone: (555) 123-4567</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
