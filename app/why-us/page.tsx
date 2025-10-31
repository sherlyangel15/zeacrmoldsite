"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Bot, Zap, Shield, Users, BarChart3, Building, CreditCard, UserCheck } from "lucide-react"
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

export default function WhyUsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="container mx-auto px-4 relative max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-8 text-balance">
              AI-Powered CRM for the Future of Business
            </h1>
            <p className="text-xl text-yellow-500 max-w-4xl mx-auto text-pretty mb-6">Simplify. Automate. Grow.</p>
            <p className="text-xl text-gray-400 max-w-5xl mx-auto mt-6 text-pretty leading-relaxed">
              Let ZeaCRM transform how you manage customers, leads, and workflows. Built with AI intelligence and
              automation, our platform helps you focus on growth while we handle the manual work.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center mt-10">
              <Button size="lg" className="text-xl px-10 py-4 bg-yellow-500 hover:bg-yellow-600 text-black">
                Book a Demo
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-xl px-10 py-4 border-gray-700 text-white hover:bg-gray-800 bg-transparent"
              >
                Get Started
              </Button>
            </div>
          </div>

          <div className="max-w-2xl mx-auto mb-16">
            <Card className="p-6 bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-gray-800">
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2 text-yellow-500">Latest Update</h3>
                <h4 className="text-xl font-bold mb-2">Personalized Care in Every Interaction</h4>
                <p className="text-gray-300 text-sm">
                  ZeaCRM is more than software - it's your growth partner. From healthcare to real estate, retail to
                  services, our platform adapts to your industry with precision and expertise. Experience the difference
                  with AI-powered personalization.
                </p>
              </div>
            </Card>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-bold text-center mb-12">The Power of ZeaCRM in Action</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="p-6 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border-gray-800 hover:border-gray-700 transition-colors">
                <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Smart Automation</h3>
                <p className="text-gray-300 text-sm mb-4">
                  Automate repetitive manual tasks with intelligent workflows that adapt to your business.
                </p>
                <div className="text-xs text-yellow-500 font-medium">
                  Result: Save 10+ hours weekly on manual tasks.
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-green-900/20 to-teal-900/20 border-gray-800 hover:border-gray-700 transition-colors">
                <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Lead Management</h3>
                <p className="text-gray-300 text-sm mb-4">
                  Capture, track, and nurture leads without missing opportunities.
                </p>
                <div className="text-xs text-yellow-500 font-medium">
                  Result: 40% increase in lead conversion rates.
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-gray-800 hover:border-gray-700 transition-colors">
                <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Data Insights</h3>
                <p className="text-gray-300 text-sm mb-4">Turn your data into actionable business decisions.</p>
                <div className="text-xs text-yellow-500 font-medium">
                  Result: Make data-driven decisions that boost sales.
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-orange-900/20 to-red-900/20 border-gray-800 hover:border-gray-700 transition-colors">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Seamless Integration</h3>
                <p className="text-gray-300 text-sm mb-4">Connect daily with your existing tools.</p>
                <div className="text-xs text-yellow-500 font-medium">
                  Result: Streamline workflows across all platforms.
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-indigo-900/20 to-blue-900/20 border-gray-800 hover:border-gray-700 transition-colors">
                <div className="w-12 h-12 bg-indigo-500 rounded-lg flex items-center justify-center mb-4">
                  <Building className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Industry Flexibility</h3>
                <p className="text-gray-300 text-sm mb-4">Tailored solutions for healthcare, real estate, and more.</p>
                <div className="text-xs text-yellow-500 font-medium">Result: Perfect fit for your industry needs.</div>
              </Card>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-bold text-center mb-4">Industry Spotlight: Healthcare CRM</h2>
            <p className="text-center text-gray-400 mb-12">
              Trusted Choice for Hospitals, Clinics, Patients & Insurance
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-6 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border-gray-800">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mb-3">
                  <Building className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Hospitals & Clinics</h4>
                <p className="text-gray-400 text-sm">
                  Manage patient records, schedule appointments, and send automated reminders.
                </p>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-red-900/20 to-pink-900/20 border-gray-800">
                <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center mb-3">
                  <CreditCard className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Pharma Sales Teams</h4>
                <p className="text-gray-400 text-sm">
                  Track doctor interactions, manage territories, and boost prescriptions.
                </p>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-green-900/20 to-teal-900/20 border-gray-800">
                <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center mb-3">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Insurance Providers</h4>
                <p className="text-gray-400 text-sm">Simplify renewals, claims, and customer communications.</p>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-purple-900/20 to-indigo-900/20 border-gray-800">
                <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center mb-3">
                  <UserCheck className="w-5 h-5 text-white" />
                </div>
                <h4 className="font-semibold mb-2">Healthcare Admins</h4>
                <p className="text-gray-400 text-sm">Ensure compliance, secure data, and reduce reporting.</p>
              </Card>
            </div>

            <div className="text-center mt-8">
              <p className="text-gray-400 text-sm">
                ZeaCRM ensures better patient care, higher sales, and time savings - all through AI-driven automation.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-bold mb-8">Features Snapshot</h2>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-300">AI Lead Tracking & Assignment System</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-300">Automated Follow-up & Appointment Scheduling</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-300">Real-Time Business Dashboard</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-300">Enterprise-Grade Security & Compliance</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-8">About Us</h2>
              <h3 className="text-xl font-semibold mb-4 text-yellow-500">Creating Automation Beyond Boundaries</h3>
              <p className="text-gray-300 leading-relaxed">
                At ZeaCRM, we believe in building more than just CRM software. We create experiences, automation, and
                intelligence. Whether you're a small business or a large enterprise, we help you scale faster with
                automation that just makes sense.
              </p>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-bold text-center mb-4">Meet Our Team</h2>
            <p className="text-center text-gray-400 mb-8">Designing Automation. Capturing Growth.</p>
            <p className="text-center text-gray-300 max-w-3xl mx-auto mb-8">
              ZeaCRM is built by CRM Experts, a company driven by automation and customer success. Our team brings
              together expertise in CRM, automation, healthcare, and AI solutions - all with one goal: your business
              growth.
            </p>
            <div className="flex justify-center">
              <img
                src="/placeholder.jpg"
                alt="ZeaCRM Team"
                className="rounded-lg max-w-md w-full"
              />
            </div>
          </div>

          <div className="text-center bg-gradient-to-br from-yellow-900/20 to-orange-900/20 rounded-lg p-12 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">Ready to Automate Your Growth?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Take the first step with ZeaCRM - the AI-powered CRM platform built for every workflow. Start your journey
              today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 bg-yellow-500 hover:bg-yellow-600 text-black">
                Request a Demo
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 border-gray-700 text-white hover:bg-gray-800 bg-transparent"
              >
                Talk to Our Experts
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Small Robot 3D Model Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/20 to-orange-900/20"></div>
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-white">
              Why Choose ZeaCRM?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our AI-powered platform is designed to grow with your business and adapt to your unique needs.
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
