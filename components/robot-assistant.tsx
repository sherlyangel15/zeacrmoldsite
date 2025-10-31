"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter, usePathname } from "next/navigation"
import { Bot } from "lucide-react"

interface RobotMessage {
  text: string
  position: { x: number; y: number }
  element: string
  action?: () => void
  actionText?: string
  page?: string
  section?: string
}

export function RobotAssistant() {
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [isEnabled, setIsEnabled] = useState(false) // Default to false, will be set from localStorage
  const [showToggleMenu, setShowToggleMenu] = useState(false)
  const [animationType, setAnimationType] = useState<"idle" | "jumping" | "running">("idle")
  const router = useRouter()
  const pathname = usePathname()

  const shouldHideRobot = () => {
    const hiddenPages = ["/login", "/signup", "/sign-up", "/sign-in", "/payment", "/checkout", "/billing"]
    return hiddenPages.some((page) => pathname.includes(page))
  }

  useEffect(() => {
    const savedState = localStorage.getItem("robotAssistantEnabled")
    if (savedState !== null) {
      setIsEnabled(JSON.parse(savedState))
    } else {
      setIsEnabled(true)
      localStorage.setItem("robotAssistantEnabled", JSON.stringify(true))
    }
  }, [])

  const getMessagesForPage = (): RobotMessage[] => {
    const basePath = pathname === "/" ? "home" : pathname.slice(1)

    const messages: Record<string, RobotMessage[]> = {
      home: [
        {
          text: "Welcome! Ready to transform your business with AI?",
          position: { x: 20, y: 25 }, // Increased top position to avoid header
          element: "hero",
          action: () => scrollToSection("features"),
          actionText: "Show me features",
        },
        {
          text: "Start your free trial and see the magic happen!",
          position: { x: 80, y: 20 },
          element: "cta-button",
          action: () => router.push("/pricing"),
          actionText: "View pricing",
        },
        {
          text: "These AI features will revolutionize your workflow!",
          position: { x: 15, y: 50 },
          element: "features",
          action: () => router.push("/features"),
          actionText: "Explore all features",
        },
        {
          text: "Our AI assistants work 24/7 to boost productivity!",
          position: { x: 85, y: 65 },
          element: "ai-section",
          action: () => scrollToSection("testimonials"),
          actionText: "Read testimonials",
        },
        {
          text: "See what 10,000+ customers say about us!",
          position: { x: 25, y: 80 },
          element: "testimonials",
          action: () => router.push("/contact-us"),
          actionText: "Contact us",
        },
      ],
      "why-us": [
        {
          text: "Discover why ZeaCRM is the future of business!",
          position: { x: 30, y: 30 },
          element: "hero",
          action: () => router.push("/"),
          actionText: "Back to home",
        },
        {
          text: "See how we help healthcare, retail & more!",
          position: { x: 70, y: 55 },
          element: "story",
          action: () => router.push("/industries"),
          actionText: "View industries",
        },
      ],
      features: [
        {
          text: "These features will automate your entire workflow!",
          position: { x: 25, y: 35 },
          element: "hero",
          action: () => router.push("/pricing"),
          actionText: "See pricing",
        },
        {
          text: "Ready to try these powerful features?",
          position: { x: 75, y: 65 },
          element: "features-grid",
          action: () => router.push("/playbook/demo"),
          actionText: "Try demo",
        },
      ],
      industries: [
        {
          text: "Find your industry and see tailored solutions!",
          position: { x: 30, y: 30 },
          element: "hero",
          action: () => router.push("/features"),
          actionText: "View features",
        },
        {
          text: "Perfect CRM solutions for every business type!",
          position: { x: 70, y: 55 },
          element: "industries-grid",
          action: () => router.push("/contact-us"),
          actionText: "Get consultation",
        },
      ],
      pricing: [
        {
          text: "Choose the perfect plan for your growth!",
          position: { x: 25, y: 35 },
          element: "hero",
          action: () => router.push("/playbook/demo"),
          actionText: "Try demo first",
        },
        {
          text: "Start your free trial - no credit card needed!",
          position: { x: 75, y: 65 },
          element: "pricing-cards",
          action: () => router.push("/contact-us"),
          actionText: "Talk to sales",
        },
      ],
      "contact-us": [
        {
          text: "Our team is here to help you succeed!",
          position: { x: 25, y: 35 },
          element: "hero",
          action: () => scrollToSection("contact-form"),
          actionText: "Fill contact form",
        },
        {
          text: "Let's chat about your business needs!",
          position: { x: 75, y: 65 },
          element: "contact-form",
          action: () => router.push("/playbook/demo"),
          actionText: "See demo",
        },
      ],
      "playbook/blogs": [
        {
          text: "Stay updated with the latest CRM insights!",
          position: { x: 30, y: 30 },
          element: "hero",
          action: () => router.push("/playbook/guides"),
          actionText: "View guides",
        },
      ],
      "playbook/guides": [
        {
          text: "Learn how to maximize your CRM potential!",
          position: { x: 30, y: 30 },
          element: "hero",
          action: () => router.push("/playbook/demo"),
          actionText: "Try demo",
        },
      ],
      "playbook/demo": [
        {
          text: "Experience ZeaCRM in action!",
          position: { x: 30, y: 30 },
          element: "hero",
          action: () => router.push("/pricing"),
          actionText: "View pricing",
        },
      ],
      "data-security": [
        {
          text: "Your data security is our top priority!",
          position: { x: 30, y: 30 },
          element: "hero",
          action: () => router.push("/contact-us"),
          actionText: "Contact us",
        },
      ],
    }

    return messages[basePath] || messages.home
  }

  const robotMessages = getMessagesForPage()

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleKeepRobot = () => {
    setIsEnabled(true)
    localStorage.setItem("robotAssistantEnabled", JSON.stringify(true))
    setShowToggleMenu(false)
  }

  const handleRemoveRobot = () => {
    setIsEnabled(false)
    localStorage.setItem("robotAssistantEnabled", JSON.stringify(false))
    setShowToggleMenu(false)
  }

  useEffect(() => {
    if (!isEnabled || shouldHideRobot()) return

    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % robotMessages.length)

      const animations: ("idle" | "jumping" | "running")[] = ["idle", "jumping", "running"]
      setAnimationType(animations[Math.floor(Math.random() * animations.length)])
    }, 8000)

    return () => clearInterval(interval)
  }, [isEnabled, robotMessages.length, pathname])

  const currentMessage = robotMessages[currentMessageIndex]

  const robotVariants = {
    idle: {
      y: [0, -5, 0],
      rotate: [0, 2, -2, 0],
      transition: {
        duration: 2,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      },
    },
    jumping: {
      y: [0, -20, 0],
      scale: [1, 1.1, 1],
      transition: {
        duration: 0.6,
        repeat: 3,
        ease: "easeOut",
      },
    },
    running: {
      x: [0, 10, -10, 0],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 1,
        repeat: 2,
        ease: "easeInOut",
      },
    },
  }

  const messageVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      y: -20,
      transition: {
        duration: 0.3,
      },
    },
  }

  return (
    <>
      <div className="fixed bottom-4 right-4 z-50">
        <AnimatePresence>
          {showToggleMenu && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10 }}
              className="absolute bottom-16 right-0 bg-white rounded-lg shadow-xl border border-gray-200 p-4 min-w-48"
            >
              <h3 className="text-sm font-semibold text-gray-800 mb-3">Robot Assistant</h3>
              <div className="space-y-2">
                <button
                  onClick={handleKeepRobot}
                  className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
                >
                  Keep it
                </button>
                <button
                  onClick={handleRemoveRobot}
                  className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors"
                >
                  Remove it
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setShowToggleMenu(!showToggleMenu)}
          className="bg-primary text-white p-3 rounded-full shadow-lg hover:bg-primary/90 transition-colors pointer-events-auto"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title="Robot Assistant Options"
        >
          <Bot size={20} />
        </motion.button>
      </div>

      <AnimatePresence mode="wait">
        {isEnabled && !shouldHideRobot() && isVisible && (
          <motion.div
            key={currentMessageIndex}
            className="fixed z-40 pointer-events-none"
            style={{
              left: `${currentMessage.position.x}%`,
              top: `${Math.max(currentMessage.position.y, 15)}%`, // Ensure minimum top position to avoid header
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.5, ease: "backOut" }}
          >
            {/* Main Body */}
            <motion.div className="relative" variants={robotVariants} animate={animationType}>
              <div className="w-16 h-16 bg-gradient-to-br from-primary to-amber-400 rounded-xl border-3 border-primary/40 shadow-xl">
                {/* Eyes */}
                <div className="flex justify-center items-center pt-3 space-x-2">
                  <motion.div
                    className="w-3 h-3 bg-black rounded-full"
                    animate={{ scale: [1, 0.8, 1] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  />
                  <motion.div
                    className="w-3 h-3 bg-black rounded-full"
                    animate={{ scale: [1, 0.8, 1] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 0.1 }}
                  />
                </div>

                {/* Mouth */}
                <motion.div
                  className="flex justify-center mt-2"
                  animate={{
                    width: animationType === "jumping" ? [12, 16, 12] : 12,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-4 h-2 bg-black rounded-full"></div>
                </motion.div>

                {/* Antenna */}
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="w-1 h-4 bg-primary rounded-full"></div>
                  <motion.div
                    className="w-2 h-2 bg-red-400 rounded-full -mt-1 mx-auto"
                    animate={{
                      scale: [1, 1.5, 1],
                      backgroundColor: ["#f87171", "#fbbf24", "#f87171"],
                    }}
                    transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                  />
                </div>
              </div>

              {/* Arms */}
              <motion.div
                className="absolute top-4 -left-3 w-3 h-2 bg-primary rounded-full"
                animate={{
                  rotate: animationType === "running" ? [0, 20, -20, 0] : [0, 10, 0],
                }}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
              />
              <motion.div
                className="absolute top-4 -right-3 w-3 h-2 bg-primary rounded-full"
                animate={{
                  rotate: animationType === "running" ? [0, -20, 20, 0] : [0, -10, 0],
                }}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
              />

              {/* Legs */}
              <motion.div
                className="absolute -bottom-2 left-3 w-2 h-3 bg-primary rounded-full"
                animate={{
                  scaleY: animationType === "jumping" ? [1, 0.8, 1.2, 1] : 1,
                }}
                transition={{ duration: 0.6, repeat: animationType === "jumping" ? 3 : 0 }}
              />
              <motion.div
                className="absolute -bottom-2 right-3 w-2 h-3 bg-primary rounded-full"
                animate={{
                  scaleY: animationType === "jumping" ? [1, 0.8, 1.2, 1] : 1,
                }}
                transition={{ duration: 0.6, repeat: animationType === "jumping" ? 3 : 0 }}
              />
            </motion.div>

            <motion.div
              className="absolute -top-20 left-1/2 transform -translate-x-1/2"
              variants={messageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div
                className={`bg-white border-2 border-primary/30 rounded-2xl px-4 py-3 shadow-lg w-max max-w-xs ${
                  currentMessage.action
                    ? "cursor-pointer hover:bg-gray-50 transition-colors pointer-events-auto"
                    : "pointer-events-none"
                }`}
                onClick={currentMessage.action}
              >
                <p className="text-sm font-medium text-gray-800 text-center leading-tight mb-1 whitespace-normal">
                  {currentMessage.text}
                </p>
                {currentMessage.actionText && (
                  <p className="text-xs text-primary font-semibold text-center">
                    Click me: {currentMessage.actionText}
                  </p>
                )}

                {/* Speech bubble tail */}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 translate-y-0.5 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-primary/30"></div>
              </div>
            </motion.div>

            {/* Particle effects for jumping */}
            {animationType === "jumping" && (
              <>
                <motion.div
                  className="absolute -top-8 -left-2 w-1 h-1 bg-primary rounded-full"
                  animate={{
                    y: [0, -20, 0],
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                  }}
                  transition={{ duration: 1, repeat: 2, delay: 0.2 }}
                />
                <motion.div
                  className="absolute -top-6 -right-2 w-1 h-1 bg-amber-400 rounded-full"
                  animate={{
                    y: [0, -15, 0],
                    opacity: [0, 1, 0],
                    scale: [0, 1, 0],
                  }}
                  transition={{ duration: 1, repeat: 2, delay: 0.4 }}
                />
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
