import { Header } from "@/components/header"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function BlogsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="container mx-auto px-4 relative max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-8 text-balance text-white">ZeaCRM Blog</h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Stay updated with the latest insights, tips, and trends in AI-powered CRM and business automation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "10 Ways AI is Transforming Customer Relationship Management",
                excerpt:
                  "Discover how artificial intelligence is revolutionizing the way businesses manage customer relationships...",
                date: "March 15, 2024",
                readTime: "5 min read",
              },
              {
                title: "The Future of Sales Automation: Beyond Basic CRM",
                excerpt:
                  "Explore advanced automation techniques that go beyond traditional CRM systems to boost your sales...",
                date: "March 12, 2024",
                readTime: "7 min read",
              },
              {
                title: "How to Choose the Right AI Assistant for Your Business",
                excerpt:
                  "A comprehensive guide to selecting AI assistants that align with your business goals and processes...",
                date: "March 10, 2024",
                readTime: "6 min read",
              },
            ].map((post, index) => (
              <Card key={index} className="p-8 hover:shadow-lg transition-shadow bg-gray-900/50 border-gray-800">
                <div className="mb-6">
                  <div className="flex items-center space-x-2 text-base text-gray-400 mb-4">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-white">{post.title}</h3>
                  <p className="text-gray-300 text-lg leading-relaxed">{post.excerpt}</p>
                </div>
                <Button variant="outline" size="lg" className="text-lg bg-transparent">
                  Read More
                </Button>
              </Card>
            ))}
          </div>

          <div className="text-center mt-20">
            <Button size="lg" className="text-xl px-10 py-4 bg-yellow-500 hover:bg-yellow-600 text-black">
              View All Posts
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
