import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Calendar, Target, MessageCircle, Play } from "lucide-react"

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="container mx-auto px-4 relative max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-8 text-balance text-white">See ZeaCRM in Action</h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Experience the power of AI-driven CRM with our interactive demos and live presentations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto mb-20">
            <div>
              <h2 className="text-3xl font-bold mb-8 text-white">Interactive Demo</h2>
              <p className="text-gray-300 mb-8 text-xl leading-relaxed">
                Try ZeaCRM yourself with our interactive demo environment. No signup required - just click and explore
                all features.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-300 text-lg">Full feature access</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-300 text-lg">Sample data included</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-300 text-lg">No time limits</span>
                </li>
              </ul>
              <Button size="lg" className="text-xl px-10 py-4 bg-yellow-500 hover:bg-yellow-600 text-black">
                Launch Interactive Demo
              </Button>
            </div>

            <Card className="p-10 bg-gray-900/50 border-gray-800">
              <h3 className="text-2xl font-bold mb-6 text-white">Schedule a Live Demo</h3>
              <p className="text-gray-300 mb-8 text-xl leading-relaxed">
                Get a personalized demonstration tailored to your business needs with one of our CRM experts.
              </p>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <Calendar className="h-8 w-8 text-yellow-500" />
                  <span className="text-gray-300 text-lg">30-minute personalized session</span>
                </div>
                <div className="flex items-center space-x-4">
                  <Target className="h-8 w-8 text-yellow-500" />
                  <span className="text-gray-300 text-lg">Customized to your industry</span>
                </div>
                <div className="flex items-center space-x-4">
                  <MessageCircle className="h-8 w-8 text-yellow-500" />
                  <span className="text-gray-300 text-lg">Q&A with CRM experts</span>
                </div>
              </div>
              <Button variant="outline" size="lg" className="w-full mt-8 bg-transparent text-lg py-3">
                Book Live Demo
              </Button>
            </Card>
          </div>

          <div className="text-center">
            <h3 className="text-xl font-bold mb-4 text-white">Demo Videos</h3>
            <p className="text-white mb-8">Watch quick feature overviews and use case demonstrations</p>
            <div className="grid md:grid-cols-3 gap-6">
              {["AI Assistant Setup (3 min)", "Lead Management (5 min)", "Automation Workflows (4 min)"].map(
                (video, index) => (
                  <Card
                    key={index}
                    className="p-6 hover:shadow-lg transition-shadow cursor-pointer bg-card/50 border-primary/20"
                  >
                    <div className="w-full h-32 bg-muted rounded-lg mb-4 flex items-center justify-center">
                      <Play className="h-12 w-12 text-primary" />
                    </div>
                    <h4 className="font-semibold text-white">{video}</h4>
                  </Card>
                ),
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
