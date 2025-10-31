import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="container mx-auto px-4 relative max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-8 text-balance text-white">Implementation Guides</h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Step-by-step guides to help you get the most out of ZeaCRM and implement best practices.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Getting Started with ZeaCRM",
                description: "Complete setup guide from account creation to your first AI assistant deployment.",
                steps: "12 steps",
                difficulty: "Beginner",
              },
              {
                title: "Advanced Automation Workflows",
                description: "Create sophisticated automation sequences that handle complex business processes.",
                steps: "8 steps",
                difficulty: "Advanced",
              },
              {
                title: "Integration Best Practices",
                description: "Connect ZeaCRM with your existing tools and maintain data consistency.",
                steps: "10 steps",
                difficulty: "Intermediate",
              },
              {
                title: "AI Training and Customization",
                description: "Train your AI assistants to understand your business context and terminology.",
                steps: "15 steps",
                difficulty: "Advanced",
              },
            ].map((guide, index) => (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow bg-gray-900/50 border-gray-800">
                <div className="flex items-center space-x-3 mb-6">
                  <span className="bg-yellow-500/10 text-yellow-500 px-3 py-1 rounded text-base">
                    {guide.difficulty}
                  </span>
                  <span className="text-gray-300 text-base">{guide.steps}</span>
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">{guide.title}</h3>
                <p className="text-gray-300 mb-6 text-lg leading-relaxed">{guide.description}</p>
                <Button variant="outline" size="lg" className="text-lg bg-transparent">
                  Start Guide
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
