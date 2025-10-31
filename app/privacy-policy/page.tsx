import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="container mx-auto px-4 max-w-5xl relative">
          <div className="text-center mb-16">
            <h1 className="text-5xl lg:text-7xl font-bold mb-8">Privacy Policy</h1>
            <p className="text-2xl text-gray-400">Last updated: January 2025</p>
          </div>

          <div className="prose prose-invert max-w-none">
            <div className="bg-gray-900/50 rounded-lg p-10 border border-gray-800 mb-10">
              <h2 className="text-3xl font-bold mb-6">Information We Collect</h2>
              <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                We collect information you provide directly to us, such as when you create an account, use our services,
                or contact us for support.
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-3 text-lg">
                <li>Account information (name, email, company details)</li>
                <li>Usage data and analytics</li>
                <li>Communication preferences</li>
                <li>Customer support interactions</li>
              </ul>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-10 border border-gray-800 mb-10">
              <h2 className="text-3xl font-bold mb-6">How We Use Your Information</h2>
              <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                We use the information we collect to provide, maintain, and improve our services.
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-3 text-lg">
                <li>Provide and maintain ZeaCRM services</li>
                <li>Process transactions and send related information</li>
                <li>Send technical notices and support messages</li>
                <li>Improve our AI algorithms and user experience</li>
              </ul>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-10 border border-gray-800 mb-10">
              <h2 className="text-3xl font-bold mb-6">Data Security</h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal information
                against unauthorized access, alteration, disclosure, or destruction.
              </p>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-10 border border-gray-800">
              <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                If you have any questions about this Privacy Policy, please contact us at privacy@zeacrm.com
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
