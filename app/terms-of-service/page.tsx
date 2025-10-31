import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="container mx-auto px-4 max-w-5xl relative">
          <div className="text-center mb-16">
            <h1 className="text-5xl lg:text-7xl font-bold mb-8">Terms of Service</h1>
            <p className="text-2xl text-gray-400">Last updated: January 2025</p>
          </div>

          <div className="prose prose-invert max-w-none">
            <div className="bg-gray-900/50 rounded-lg p-10 border border-gray-800 mb-10">
              <h2 className="text-3xl font-bold mb-6">Acceptance of Terms</h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                By accessing and using ZeaCRM, you accept and agree to be bound by the terms and provision of this
                agreement.
              </p>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-10 border border-gray-800 mb-10">
              <h2 className="text-3xl font-bold mb-6">Use License</h2>
              <p className="text-gray-300 text-lg leading-relaxed mb-4">
                Permission is granted to temporarily use ZeaCRM for personal and commercial purposes. This is the grant
                of a license, not a transfer of title.
              </p>
              <ul className="list-disc list-inside text-gray-300 text-lg space-y-2">
                <li>Use the service in accordance with applicable laws</li>
                <li>Not attempt to reverse engineer or hack the platform</li>
                <li>Not use the service for illegal or unauthorized purposes</li>
                <li>Respect intellectual property rights</li>
              </ul>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-10 border border-gray-800 mb-10">
              <h2 className="text-3xl font-bold mb-6">Service Availability</h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                We strive to maintain 99.9% uptime but cannot guarantee uninterrupted service. Scheduled maintenance
                will be communicated in advance.
              </p>
            </div>

            <div className="bg-gray-900/50 rounded-lg p-10 border border-gray-800">
              <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                For questions regarding these terms, please contact us at legal@zeacrm.com
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
