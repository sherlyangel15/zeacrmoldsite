import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/68c6c410024cf8ec47d6e3a7%281%29-wxwdMlKtAACc61zStxXX3jGSDq9wm6.png"
                alt="ZeaCRM Logo"
                className="h-12 w-auto"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              ZeaCRM is an AI-powered CRM platform built for all industries — from healthcare to real estate, retail,
              and beyond.
            </p>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 tracking-wide">PRODUCT</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/features" className="text-gray-400 hover:text-white transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-gray-400 hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/industries" className="text-gray-400 hover:text-white transition-colors">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/playbook/blogs" className="text-gray-400 hover:text-white transition-colors">
                  PlayBooks
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 tracking-wide">SUPPORT</h3>
            <ul className="space-y-4">
              <li>
                <Link href="/contact-us" className="text-gray-400 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service" className="text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/data-security" className="text-gray-400 hover:text-white transition-colors">
                  Data Security and Compliance
                </Link>
              </li>
            </ul>
          </div>

          {/* Follow Us and Newsletter */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 tracking-wide">FOLLOW US</h3>

            {/* Social Media Icons */}
            <div className="flex space-x-4 mb-8">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
              >
                <Facebook className="h-5 w-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
              >
                <Instagram className="h-5 w-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
              >
                <Linkedin className="h-5 w-5 text-white" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors"
              >
                <Youtube className="h-5 w-5 text-white" />
              </a>
            </div>

            {/* Newsletter Signup */}
            <div>
              <p className="text-white font-semibold mb-4">Subscribe for product updates and automation tips.</p>
              <div className="flex">
                <Input
                  type="email"
                  placeholder="Your email"
                  className="bg-gray-800 border-gray-700 text-white placeholder-gray-400 rounded-r-none focus:border-yellow-500"
                />
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-l-none px-6">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-500 text-sm">© 2025 ZeaCRM | Powered by URL Factory | All rights reserved</p>
        </div>
      </div>
    </footer>
  )
}
