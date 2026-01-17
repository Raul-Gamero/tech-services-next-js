import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy | Tech Services LLC",
  description: "Privacy policy detailing how Tech Services LLC collects, uses, and protects your personal information.",
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl border p-8 md:p-12 shadow-lg">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Privacy Policy
            </h1>

            <div className="text-foreground space-y-8">
              <div className="text-center text-muted-foreground mb-8">
                <p>Last updated: {new Date().toLocaleDateString()}</p>
              </div>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">1. Information We Collect</h2>
                <p className="leading-relaxed mb-4 text-foreground">
                  We collect information you provide directly to us, such as when you:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4 text-foreground">
                  <li>Contact us through our website forms or email</li>
                  <li>Request quotes or consultations</li>
                  <li>Subscribe to our newsletter or updates</li>
                  <li>Engage with our services or support</li>
                </ul>
                <p className="leading-relaxed mt-4 text-foreground">
                  This may include your name, email address, phone number, company information, and project details.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">2. How We Use Your Information</h2>
                <p className="leading-relaxed mb-4 text-foreground">We use the information we collect to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4 text-foreground">
                  <li>Provide, maintain, and improve our services</li>
                  <li>Respond to your inquiries and provide customer support</li>
                  <li>Send you technical notices, updates, and administrative messages</li>
                  <li>Communicate with you about services, offers, and events</li>
                  <li>Process transactions and send related information</li>
                  <li>Monitor and analyze trends and usage patterns</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">3. Information Sharing and Disclosure</h2>
                <p className="leading-relaxed mb-4 text-foreground">
                  We do not sell, trade, or otherwise transfer your personal information to third parties except in the
                  following circumstances:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4 text-foreground">
                  <li>With your explicit consent</li>
                  <li>To comply with legal obligations or court orders</li>
                  <li>To protect our rights, property, or safety, or that of others</li>
                  <li>
                    With trusted service providers who assist in our operations (under strict confidentiality
                    agreements)
                  </li>
                  <li>In connection with a merger, acquisition, or sale of assets</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">4. Data Security</h2>
                <p className="leading-relaxed text-foreground">
                  We implement appropriate technical and organizational security measures to protect your personal
                  information against unauthorized access, alteration, disclosure, or destruction. This includes
                  encryption, secure servers, and regular security assessments. However, no method of transmission over
                  the internet is 100% secure.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">5. Cookies and Tracking Technologies</h2>
                <p className="leading-relaxed text-foreground">
                  We use cookies and similar tracking technologies to enhance your experience on our website. For
                  detailed information about our cookie practices, please refer to our{" "}
                  <a href="/cookies" className="text-secondary hover:text-primary underline">
                    Cookies Policy
                  </a>
                  .
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">6. Data Retention</h2>
                <p className="leading-relaxed text-foreground">
                  We retain your personal information for as long as necessary to fulfill the purposes outlined in this
                  privacy policy, unless a longer retention period is required or permitted by law. We will delete or
                  anonymize your information when it is no longer needed.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">7. Your Rights and Choices</h2>
                <p className="leading-relaxed mb-4 text-foreground">
                  You have the following rights regarding your personal information:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4 text-foreground">
                  <li>Access and review your personal information</li>
                  <li>Correct inaccurate or incomplete information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Object to or restrict processing of your information</li>
                  <li>Withdraw consent where processing is based on consent</li>
                  <li>Request data portability</li>
                </ul>
                <p className="leading-relaxed mt-4 text-foreground">
                  To exercise these rights, please contact us using the information provided below.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">8. Third-Party Links</h2>
                <p className="leading-relaxed text-foreground">
                  Our website may contain links to third-party websites. We are not responsible for the privacy
                  practices or content of these external sites. We encourage you to review the privacy policies of any
                  third-party sites you visit.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">9. Children's Privacy</h2>
                <p className="leading-relaxed text-foreground">
                  Our services are not directed to individuals under the age of 18. We do not knowingly collect personal
                  information from children under 18. If we become aware that we have collected such information, we
                  will take steps to delete it promptly.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">10. International Data Transfers</h2>
                <p className="leading-relaxed text-foreground">
                  Your information may be transferred to and processed in countries other than your own. We ensure
                  appropriate safeguards are in place to protect your information in accordance with this privacy policy
                  and applicable laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">11. Changes to This Privacy Policy</h2>
                <p className="leading-relaxed text-foreground">
                  We may update this privacy policy from time to time. We will notify you of any changes by posting the
                  new policy on this page and updating the "Last updated" date. Your continued use of our services
                  constitutes acceptance of any changes.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-primary mb-4">12. Contact Us</h2>
                <p className="leading-relaxed text-foreground">
                  If you have any questions about this Privacy Policy or our data practices, please contact us at:
                </p>
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <p className="text-foreground">
                    <strong>Tech Services LLC</strong>
                  </p>
                  <p className="text-foreground">Email: privacy@techservicesllc.com</p>
                  <p className="text-foreground">Phone: (555) 123-4567</p>
                  <p className="text-foreground">Address: [Your Business Address]</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
