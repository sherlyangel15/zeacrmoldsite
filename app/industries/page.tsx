import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Search,
  Stethoscope,
  Building2,
  ShoppingCart,
  Briefcase,
  GraduationCap,
  DollarSign,
  Car,
  Bot,
  Zap,
  Shield,
  Cog,
  TrendingUp,
} from "lucide-react"

export default function IndustriesPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="container mx-auto px-4 relative max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-8 text-balance">Healthcare-First Platform for Every Industry</h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto text-pretty mb-8">
              AI-Powered Solutions Tailored to Your Workflow
            </p>
            <p className="text-lg text-gray-400 max-w-5xl mx-auto text-pretty leading-relaxed">
              From healthcare practices and medical clinics to real estate and retail, our platform adapts to your unique challenges with
              automation-first solutions. Discover how we help businesses streamline operations, enhance customer
              relationships, and drive growth—with healthcare as our specialty.
            </p>
          </div>

          <div className="max-w-2xl mx-auto mb-16">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search for a solution (e.g. 'doctor availability', 'patient scheduling')..."
                className="pl-10 py-3 bg-gray-900 border-gray-700 text-white placeholder-gray-400"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {[
              {
                title: "Healthcare",
                icon: Stethoscope,
                color: "from-blue-900/20 to-cyan-900/20",
                borderColor: "border-blue-500/20 hover:border-blue-500/40",
              },
              {
                title: "Real Estate",
                icon: Building2,
                color: "from-green-900/20 to-teal-900/20",
                borderColor: "border-green-500/20 hover:border-green-500/40",
              },
              {
                title: "Retail & E-Commerce",
                icon: ShoppingCart,
                color: "from-purple-900/20 to-pink-900/20",
                borderColor: "border-purple-500/20 hover:border-purple-500/40",
              },
              {
                title: "Professional Services",
                icon: Briefcase,
                color: "from-orange-900/20 to-red-900/20",
                borderColor: "border-orange-500/20 hover:border-orange-500/40",
              },
              {
                title: "Education & Training",
                icon: GraduationCap,
                color: "from-indigo-900/20 to-blue-900/20",
                borderColor: "border-indigo-500/20 hover:border-indigo-500/40",
              },
              {
                title: "Finance & Insurance",
                icon: DollarSign,
                color: "from-yellow-900/20 to-orange-900/20",
                borderColor: "border-yellow-500/20 hover:border-yellow-500/40",
              },
              {
                title: "Automotive & Manufacturing",
                icon: Car,
                color: "from-gray-900/20 to-slate-900/20",
                borderColor: "border-gray-500/20 hover:border-gray-500/40",
              },
            ].map((industry, index) => (
              <Card
                key={index}
                className={`p-6 text-center bg-gradient-to-br ${industry.color} border ${industry.borderColor} transition-all duration-300 group cursor-pointer`}
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-white/10 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                  <industry.icon className="w-8 h-8 text-yellow-500" />
                </div>
                <h3 className="text-lg font-semibold text-white">{industry.title}</h3>
              </Card>
            ))}
          </div>

          <div className="text-center mb-16">
            <h2 className="text-2xl font-bold mb-4">Select an Industry</h2>
            <p className="text-gray-400">Please choose a category above to see tailored CRM solutions.</p>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-bold text-center mb-4">Why Our Platform?</h2>
            <p className="text-center text-gray-400 mb-12">
              Our platform is built on five core principles to guarantee your success, with healthcare as our foundation.
            </p>

            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Bot className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="font-semibold mb-2 text-white">AI-Powered</h3>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="font-semibold mb-2 text-white">Automation-First</h3>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-purple-500" />
                </div>
                <h3 className="font-semibold mb-2 text-white">HIPAA Compliant</h3>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-orange-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Cog className="w-8 h-8 text-orange-500" />
                </div>
                <h3 className="font-semibold mb-2 text-white">Industry-Ready</h3>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-yellow-500" />
                </div>
                <h3 className="font-semibold mb-2 text-white">Proven Impact</h3>
              </div>
            </div>
          </div>

          <div className="text-center bg-gradient-to-br from-yellow-900/20 to-orange-900/20 rounded-lg p-12 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">Your industry is evolving—your platform should too.</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              See how our platform can deliver care with efficiency, accuracy, and trust for your business—especially in healthcare.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-base px-8 bg-yellow-500 hover:bg-yellow-600 text-black">
                See Healthcare Demo
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-base px-8 border-gray-700 text-white hover:bg-gray-800 bg-transparent"
              >
                Start Free Trial
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
