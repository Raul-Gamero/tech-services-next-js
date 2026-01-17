import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Cookies Policy | Tech Services LLC",
  description:
    "Learn about how Tech Services LLC uses cookies to enhance your browsing experience and provide better services.",
}

export default function CookiesPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Cookies Policy
            </h1>
            <p className="text-xl text-muted-foreground">Understanding how we use cookies to enhance your experience</p>
            <div className="text-sm text-muted-foreground mt-4">Last updated: December 2024</div>
          </div>

          {/* Content */}
          <div className="bg-card rounded-2xl p-8 md:p-12 border shadow-lg">
            <div className="prose prose-gray max-w-none">
              {/* What are Cookies */}
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-primary mb-4">What are Cookies?</h2>
                <p className="text-foreground leading-relaxed mb-4">
                  Cookies are small text files that are stored on your computer or mobile device when you visit our
                  website. They help us provide you with a better experience by remembering your preferences and
                  understanding how you use our site.
                </p>
              </section>

              {/* How We Use Cookies */}
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-primary mb-4">How We Use Cookies</h2>
                <p className="text-foreground leading-relaxed mb-4">
                  Tech Services LLC uses cookies for the following purposes:
                </p>
                <ul className="list-disc list-inside text-foreground space-y-2 ml-4">
                  <li>To remember your preferences and settings</li>
                  <li>To analyze website traffic and usage patterns</li>
                  <li>To improve our website functionality and user experience</li>
                  <li>To provide personalized content and recommendations</li>
                  <li>To ensure the security of our website and services</li>
                </ul>
              </section>

              {/* Types of Cookies */}
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-primary mb-4">Types of Cookies We Use</h2>

                <div className="space-y-6">
                  <div className="bg-muted rounded-lg p-6 border">
                    <h3 className="text-lg font-semibold text-primary mb-2">Essential Cookies</h3>
                    <p className="text-foreground">
                      These cookies are necessary for the website to function properly. They enable basic functions like
                      page navigation and access to secure areas of the website.
                    </p>
                  </div>

                  <div className="bg-muted rounded-lg p-6 border">
                    <h3 className="text-lg font-semibold text-secondary mb-2">Analytics Cookies</h3>
                    <p className="text-foreground">
                      We use analytics cookies to understand how visitors interact with our website. This helps us
                      improve our services and user experience.
                    </p>
                  </div>

                  <div className="bg-muted rounded-lg p-6 border">
                    <h3 className="text-lg font-semibold text-primary mb-2">Functional Cookies</h3>
                    <p className="text-foreground">
                      These cookies enable enhanced functionality and personalization, such as remembering your
                      preferences and providing customized content.
                    </p>
                  </div>

                  <div className="bg-muted rounded-lg p-6 border">
                    <h3 className="text-lg font-semibold text-secondary mb-2">Marketing Cookies</h3>
                    <p className="text-foreground">
                      These cookies track your browsing habits to provide relevant advertisements and measure the
                      effectiveness of our marketing campaigns.
                    </p>
                  </div>
                </div>
              </section>

              {/* Third-Party Cookies */}
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-primary mb-4">Third-Party Cookies</h2>
                <p className="text-foreground leading-relaxed mb-4">
                  We may use third-party services that set cookies on our website, including:
                </p>
                <ul className="list-disc list-inside text-foreground space-y-2 ml-4">
                  <li>Google Analytics for website analytics</li>
                  <li>Social media platforms for sharing functionality</li>
                  <li>Customer support tools for chat functionality</li>
                  <li>Marketing and advertising platforms</li>
                </ul>
              </section>

              {/* Managing Cookies */}
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-primary mb-4">Managing Your Cookie Preferences</h2>
                <p className="text-foreground leading-relaxed mb-4">
                  You have the right to control how cookies are used on your device. You can:
                </p>
                <ul className="list-disc list-inside text-foreground space-y-2 ml-4 mb-4">
                  <li>Accept or decline cookies through your browser settings</li>
                  <li>Delete existing cookies from your device</li>
                  <li>Set your browser to notify you when cookies are being sent</li>
                  <li>Block all cookies (though this may affect website functionality)</li>
                </ul>
                <p className="text-foreground leading-relaxed">
                  Please note that disabling certain cookies may impact your experience on our website and limit the
                  functionality of some features.
                </p>
              </section>

              {/* Browser Settings */}
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-primary mb-4">Browser Cookie Settings</h2>
                <p className="text-foreground leading-relaxed mb-4">
                  You can manage cookies through your browser settings. Here are links to cookie management for popular
                  browsers:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-muted rounded-lg p-4 border">
                    <h4 className="font-semibold text-white mb-2">Chrome</h4>
                    <p className="text-sm text-foreground">Settings → Privacy and Security → Cookies</p>
                  </div>
                  <div className="bg-muted rounded-lg p-4 border">
                    <h4 className="font-semibold text-white mb-2">Firefox</h4>
                    <p className="text-sm text-foreground">Options → Privacy & Security → Cookies</p>
                  </div>
                  <div className="bg-muted rounded-lg p-4 border">
                    <h4 className="font-semibold text-white mb-2">Safari</h4>
                    <p className="text-sm text-foreground">Preferences → Privacy → Cookies</p>
                  </div>
                  <div className="bg-muted rounded-lg p-4 border">
                    <h4 className="font-semibold text-white mb-2">Edge</h4>
                    <p className="text-sm text-foreground">Settings → Privacy → Cookies</p>
                  </div>
                </div>
              </section>

              {/* Updates */}
              <section className="mb-8">
                <h2 className="text-2xl font-semibold text-primary mb-4">Updates to This Policy</h2>
                <p className="text-foreground leading-relaxed">
                  We may update this Cookies Policy from time to time to reflect changes in our practices or for other
                  operational, legal, or regulatory reasons. We encourage you to review this policy periodically to stay
                  informed about how we use cookies.
                </p>
              </section>

              {/* Contact */}
              <section className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6 border">
                <h2 className="text-2xl font-semibold text-primary mb-4">Contact Us</h2>
                <p className="text-foreground leading-relaxed mb-4">
                  If you have any questions about our use of cookies or this Cookies Policy, please contact us:
                </p>
                <div className="space-y-2 text-foreground">
                  <p>
                    <strong>Email:</strong> support@technoservicesdigital.com
                  </p>
                  <p>
                    <strong>Phone:</strong> +1 (573) 489-9031
                  </p>
                  <p>
                    <strong>Address:</strong> Ashland, MO 65010
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
