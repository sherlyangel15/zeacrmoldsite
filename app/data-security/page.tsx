import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"

export default function DataSecurityPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="container mx-auto px-4 relative max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-8">Data Security & Compliance</h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Your data security is our top priority. Learn about our comprehensive security measures and compliance
              standards.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto mb-20">
            <Card className="p-10 bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-gray-800">
              <div className="w-20 h-20 bg-blue-500 rounded-lg flex items-center justify-center mb-8">
                <span className="text-white text-3xl">🔒</span>
              </div>
              <h3 className="text-2xl font-bold mb-6 text-white">Enterprise-Grade Security</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                End-to-end encryption, secure data centers, and regular security audits ensure your data is protected at
                all times.
              </p>
            </Card>

            <Card className="p-10 bg-gradient-to-br from-green-900/20 to-blue-900/20 border-gray-800">
              <div className="w-20 h-20 bg-green-500 rounded-lg flex items-center justify-center mb-8">
                <span className="text-white text-3xl">✅</span>
              </div>
              <h3 className="text-2xl font-bold mb-6 text-white">GDPR Compliant</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Full compliance with GDPR, CCPA, and other international data protection regulations.
              </p>
            </Card>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-900/50 rounded-lg p-8 border border-gray-800 mb-8">
              <h2 className="text-2xl font-bold mb-6">Security Measures</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-2 text-yellow-500">Data Encryption</h4>
                  <p className="text-gray-300 text-sm">
                    AES-256 encryption for data at rest and TLS 1.3 for data in transit
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-yellow-500">Access Controls</h4>
                  <p className="text-gray-300 text-sm">Multi-factor authentication and role-based access controls</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-yellow-500">Regular Audits</h4>
                  <p className="text-gray-300 text-sm">Third-party security audits and penetration testing</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-yellow-500">Backup & Recovery</h4>
                  <p className="text-gray-300 text-sm">Automated backups with point-in-time recovery capabilities</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-8 border border-gray-800">
              <h2 className="text-2xl font-bold mb-6">Compliance Standards</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">SOC</span>
                  </div>
                  <h4 className="font-semibold mb-2">SOC 2 Type II</h4>
                  <p className="text-gray-400 text-sm">Certified for security, availability, and confidentiality</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">ISO</span>
                  </div>
                  <h4 className="font-semibold mb-2">ISO 27001</h4>
                  <p className="text-gray-400 text-sm">International standard for information security management</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <span className="text-white font-bold">GDPR</span>
                  </div>
                  <h4 className="font-semibold mb-2">GDPR Ready</h4>
                  <p className="text-gray-400 text-sm">Full compliance with European data protection regulation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
