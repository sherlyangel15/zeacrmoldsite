"use client"

import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"

export function Header() {
  return (
    <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 group">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/68c6c410024cf8ec47d6e3a7%281%29-wxwdMlKtAACc61zStxXX3jGSDq9wm6.png"
            alt="ZeaCRM Logo"
            className="h-8 w-auto transition-transform duration-200 group-hover:scale-110"
          />
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <Link
            href="/why-us"
            className="text-muted-foreground hover:text-foreground transition-all duration-200 hover:scale-105 relative group"
          >
            Why Us
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link
            href="/features"
            className="text-muted-foreground hover:text-foreground transition-all duration-200 hover:scale-105 relative group"
          >
            Features
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link
            href="/industries"
            className="text-muted-foreground hover:text-foreground transition-all duration-200 hover:scale-105 relative group"
          >
            Industries
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
          </Link>
          <Link
            href="/pricing"
            className="text-muted-foreground hover:text-foreground transition-all duration-200 hover:scale-105 relative group"
          >
            Pricing
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center space-x-1 text-muted-foreground hover:text-foreground transition-all duration-200 hover:scale-105 relative group">
              <span>PlayBook</span>
              <ChevronDown className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180" />
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem asChild>
                <Link href="/playbook/blogs">Blogs</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/playbook/guides">Guides</Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/playbook/demo">Demo</Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm">
            Log in
          </Button>
          <Button size="sm">Get Started</Button>
        </div>
      </div>
    </header>
  )
}
