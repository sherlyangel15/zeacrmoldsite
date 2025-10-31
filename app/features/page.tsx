"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Users,
  Mail,
  DollarSign,
  Calendar,
  Bot,
  Star,
  CreditCard,
  BarChart3,
  Link,
  Zap,
  Brain,
  Target,
  Flame,
  Check,
} from "lucide-react"
import { Canvas } from "@react-three/fiber"
import { useGLTF, Environment, OrbitControls } from "@react-three/drei"
import { useFrame } from "@react-three/fiber"
import { Suspense, useRef, useEffect } from "react"
import * as THREE from "three"

// Small Robot 3D Model Component
// Credits: Based on the "Small Robot" model from https://github.com/sherlyangel15/3dmodel/tree/main/small_robot
// License: Check LICENSE file in the repository for specific attribution requirements
function SmallRobot({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
  const modelUrl = 'https://raw.githubusercontent.com/sherlyangel15/3dmodel/main/small_robot/scene.gltf'
  
  try {
    const { scene, animations } = useGLTF(modelUrl)
    const modelRef = useRef<any>()
    const mixerRef = useRef<any>()
    
    console.log('SmallRobot loaded:', { scene, animations: animations?.length || 0 })

    useEffect(() => {
      if (animations && animations.length > 0 && modelRef.current) {
        // Create animation mixer for built-in animations
        mixerRef.current = new THREE.AnimationMixer(modelRef.current)
        
        // Play all available animations from the bin file with random delays
        animations.forEach((clip, index) => {
          console.log(`Playing animation ${index}:`, clip.name, 'Duration:', clip.duration)
          const action = mixerRef.current.clipAction(clip)
          action.setLoop(THREE.LoopRepeat, Infinity) // Loop the animation
          action.setEffectiveWeight(1.0) // Ensure full weight
          action.setDuration(clip.duration * 1.5) // Slightly slow down animation
          
          // Add random delay after each loop
          const playWithDelay = () => {
            action.play()
            setTimeout(() => {
              action.stop()
              const randomDelay = Math.random() * 1500 + 300 // Random delay between 0.3-1.8 seconds
              setTimeout(() => {
                playWithDelay() // Restart after random delay
              }, randomDelay)
            }, clip.duration * 1000) // Wait for animation to complete
          }
          
          playWithDelay()
        })
      } else {
        console.log('No animations found or model not ready')
      }
    }, [animations])

    useFrame((state, delta) => {
      if (modelRef.current) {
        // Update animation mixer to play animations from bin file
        if (mixerRef.current) {
          mixerRef.current.update(delta)
        }
      }
    })

    return (
      <group 
        ref={modelRef} 
        position={position} 
        scale={scale}
        rotation={[0, Math.PI, 0]} // Face the camera
      >
        <primitive object={scene} />
      </group>
    )
  } catch (error) {
    console.error('Failed to load Small Robot model:', error)
    // Return null instead of a box to prevent showing fallback
    return null
  }
}

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="container mx-auto px-4 relative max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-8 text-balance">Healthcare Platform Features</h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto text-pretty mb-6">
              Your All-in-One AI-Powered Healthcare Management Platform
            </p>
            <p className="text-lg text-gray-400 max-w-5xl mx-auto mt-6 text-pretty leading-relaxed">
              Managing healthcare practices shouldn't feel complicated. With our platform, everything you need—doctor availability tracking, 
              patient scheduling, appointment management, and practice optimization—lives inside one intelligent system. 
              Powered by AI and built for healthcare, our platform helps you provide better patient care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {[
              {
                title: "Smart Doctor Availability Tracking",
                description:
                  "Never let patients wait again. Our platform automatically tracks doctor schedules in real-time and notifies patients when their doctor is available.",
                features: [
                  "AI-driven availability monitoring to track doctor status",
                  "Real-time updates to patient communication systems",
                  "Visual dashboard to manage doctor schedules and patient flow",
                ],
                result: "Result: Reduced wait times, improved patient satisfaction.",
                icon: <Users className="w-14 h-14" />,
                color: "from-yellow-900/20 to-amber-900/20",
              },
              {
                title: "Patient Communication Automation",
                description:
                  "Turn manual patient outreach into automated care coordination. Our AI handles appointment reminders, availability updates, and patient communications 24/7.",
                features: [
                  "Multi-step patient communication campaigns",
                  "Personalized AI follow-ups for appointment updates",
                  "Ready-to-use healthcare communication templates",
                ],
                result: "Result: Consistent patient communication that builds trust and reduces no-shows.",
                icon: <Mail className="w-14 h-14" />,
                color: "from-blue-900/20 to-cyan-900/20",
              },
              {
                title: "Appointment Pipeline & Patient Flow",
                description:
                  "Optimize patient flow with less stress. Our platform gives you a clear view of your appointment pipeline with automated scheduling and patient progress tracking.",
                features: [
                  "Automated scheduling to ensure nothing slips through",
                  "Task creation linked to patient care progress",
                  "Forecasting tools to predict patient volume",
                ],
                result: "Result: A faster, more efficient patient care process.",
                icon: <DollarSign className="w-14 h-14" />,
                color: "from-green-900/20 to-emerald-900/20",
              },
              {
                title: "Smart Appointment & Scheduling System",
                description: "Say goodbye to double bookings and missed appointments. Our platform makes healthcare scheduling effortless.",
                features: [
                  "Online booking pages for patients",
                  "Auto-reminders via SMS, email, or patient portal",
                  "Seamless sync with EMR systems and practice calendars",
                ],
                result: "Result: Fewer no-shows, more productive practice time.",
                icon: <Calendar className="w-14 h-14" />,
                color: "from-purple-900/20 to-violet-900/20",
              },
              {
                title: "AI-Powered Patient Conversations",
                description:
                  "Let AI help you provide better patient care. Our artificial intelligence connects with patient communication channels to provide instant support.",
                features: [
                  "Automated patient responses that save time",
                  "Intelligent detection to identify urgent patient messages",
                  "Smart patient communication registry 24/7",
                ],
                result: "Result: Faster patient responses, happier patients.",
                icon: <Bot className="w-14 h-14" />,
                color: "from-indigo-900/20 to-blue-900/20",
              },
              {
                title: "Patient Satisfaction & Review Management",
                description:
                  "Your reputation is your practice. Our platform helps you collect positive patient reviews and respond to feedback professionally.",
                features: [
                  "Automated review requests after appointments or visits",
                  "Patient satisfaction monitoring to track feedback",
                  "Display positive reviews on your practice website",
                ],
                result: "Result: More trust, more patients.",
                icon: <Star className="w-14 h-14" />,
                color: "from-pink-900/20 to-rose-900/20",
              },
              {
                title: "Healthcare Payments & Billing",
                description:
                  "Make it easy for patients to pay you. Our platform comes with integrated healthcare payments and automated billing.",
                features: [
                  "Online medical bills with one-click payment",
                  "Automated reminders for pending payments",
                  "Support for insurance processing and patient payments",
                ],
                result: "Result: Faster payments, smoother practice cash flow.",
                icon: <CreditCard className="w-14 h-14" />,
                color: "from-orange-900/20 to-red-900/20",
              },
              {
                title: "Practice Analytics & Reporting",
                description: "Turn your practice data into better patient care decisions. Our platform gives you real-time healthcare insights at your fingertips.",
                features: [
                  "Visual dashboards for patient flow & practice performance",
                  "Custom reports tailored to your healthcare KPIs",
                  "Predictive analytics to plan practice growth",
                ],
                result: "Result: Clarity on what's working—and what's not.",
                icon: <BarChart3 className="w-14 h-14" />,
                color: "from-teal-900/20 to-cyan-900/20",
              },
              {
                title: "EMR & Healthcare Integrations",
                description: "Already using healthcare tools you love? Our platform connects with them easily.",
                features: [
                  "EMR systems, billing software, and patient portals",
                  "API support for advanced healthcare workflows",
                  "One-click setup for popular healthcare automation",
                ],
                result: "Result: A platform that grows with your practice.",
                icon: <Link className="w-14 h-14" />,
                color: "from-slate-900/20 to-gray-900/20",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className={`p-10 bg-gradient-to-br ${feature.color} border-gray-800 hover:border-yellow-500/50 transition-all duration-300`}
              >
                <div className="text-yellow-400 mb-8">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-6 text-white">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed mb-6 text-base">{feature.description}</p>
                <ul className="space-y-3 mb-6">
                  {feature.features.map((item, idx) => (
                    <li key={idx} className="text-gray-400 text-sm flex items-start">
                      <Check className="text-yellow-400 mr-3 w-5 h-5 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-yellow-400 font-semibold text-lg">{feature.result}</p>
              </Card>
            ))}
          </div>

          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-8 text-white">Why Choose Our Healthcare Platform?</h2>
            <p className="text-lg text-gray-300 mb-12 max-w-4xl mx-auto">
              Most healthcare platforms add complexity. Ours removes it. Our automation-first design means you get:
            </p>

            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-12">
              <div className="text-center">
                <Zap className="text-yellow-400 w-8 h-8 mb-4 mx-auto" />
                <h3 className="text-lg font-semibold text-white mb-2">
                  Simple setup that your medical team can use from day one
                </h3>
              </div>
              <div className="text-center">
                <Brain className="text-yellow-400 w-8 h-8 mb-4 mx-auto" />
                <h3 className="text-lg font-semibold text-white mb-2">AI intelligence built into every healthcare feature</h3>
              </div>
              <div className="text-center">
                <Target className="text-yellow-400 w-8 h-8 mb-4 mx-auto" />
                <h3 className="text-lg font-semibold text-white mb-2">
                  Flexibility to adapt to any healthcare specialty and practice size
                </h3>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-500/10 to-amber-500/10 rounded-lg p-8 border border-yellow-500/20">
              <p className="text-xl font-bold text-yellow-400 mb-4 flex items-center justify-center gap-3">
                <Flame className="w-8 h-8" />
                With our platform, you don't just manage patients—you automate your entire healthcare practice workflow.
              </p>
            </div>
          </div>

          <div className="text-center bg-gradient-to-br from-yellow-900/20 to-amber-900/20 rounded-lg p-12 border border-yellow-500/20">
            <h2 className="text-2xl font-bold mb-4 text-white">Ready to Transform Your Healthcare Practice?</h2>
            <p className="text-base text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of healthcare providers already using our AI-powered features to automate workflows and optimize
              their patient care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-base px-8 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold">
                Start Free Trial
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-base px-8 border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 bg-transparent"
              >
                See Healthcare Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Small Robot 3D Model Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-blue-900/20"></div>
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
              Experience the Future of Healthcare Management
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our AI-powered platform brings your healthcare practice to life with intelligent automation and smart patient care insights.
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl"></div>
            {/* 3D Small Robot Model */}
            <div className="relative z-10 w-full h-[400px] max-w-lg mx-auto">
              <Canvas camera={{ position: [0, 2, 6], fov: 50 }} style={{ background: "transparent" }}>
                <Suspense fallback={
                  <mesh position={[0, 0, 0]} scale={1.5}>
                    <boxGeometry args={[1, 1, 1]} />
                    <meshStandardMaterial color="#4A90E2" />
                  </mesh>
                }>
                  <ambientLight intensity={0.6} />
                  <directionalLight position={[10, 10, 5]} intensity={1} />
                  <pointLight position={[-5, 5, 5]} intensity={0.8} color="#4F46E5" />
                  <pointLight position={[5, -5, -5]} intensity={0.6} color="#EC4899" />
                  <spotLight position={[0, 10, 0]} intensity={1.2} color="#FFD700" angle={0.3} />
                  
                  <SmallRobot position={[0, 0, 0]} scale={2.0} />
                  
                  <Environment preset="studio" />
                  <OrbitControls enableZoom={false} enablePan={true} enableRotate={true} />
                </Suspense>
              </Canvas>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
