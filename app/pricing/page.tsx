"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, ChevronDown } from "lucide-react"
import { useState } from "react"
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

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="container mx-auto px-4 relative max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-5xl font-bold mb-8 text-balance">Healthcare Platform Pricing</h1>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto text-pretty mb-6">
              Simple, Transparent, and HIPAA-Compliant Plans
            </p>
            <p className="text-lg text-gray-400 max-w-5xl mx-auto mt-6 text-pretty leading-relaxed">
              Our platform offers flexible pricing designed to fit healthcare practices of all sizes. Whether you're a solo practitioner
              or a large medical group, we have a plan that matches your practice growth journey.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-20">
            <Card className="p-10 relative bg-gradient-to-br from-gray-900/50 to-black/50 border-gray-800">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4 text-white">Solo Practice</h3>
                <p className="text-gray-400 mb-6 text-base">For individual practitioners and small medical practices.</p>
                <div className="text-4xl font-bold mb-8 text-white">
                  ₹4,999<span className="text-lg text-gray-400">/month</span>
                </div>

                <ul className="space-y-4 mb-10 text-left">
                  {[
                    "3 Medical Staff Users",
                    "Patient Records up to 5,000",
                    "5 Healthcare Workflows",
                    "Basic Practice Reporting",
                    "HIPAA Compliant Support",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <Check className="h-6 w-6 text-yellow-500" />
                      <span className="text-gray-300 text-base">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mb-8">
                  <div className="text-base text-yellow-500 font-medium mb-4">
                    Great for getting your healthcare practice and patient management workflows up and running.
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full bg-transparent border-gray-700 text-white hover:bg-gray-800 text-xl py-3"
                >
                  Start Free Trial
                </Button>
              </div>
            </Card>

            <Card className="p-10 relative bg-gradient-to-br from-yellow-900/20 to-orange-900/20 border-yellow-500/50">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-yellow-500 text-black px-4 py-1 rounded-full text-sm font-medium">
                  MOST POPULAR
                </span>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4 text-white">Medical Group</h3>
                <p className="text-gray-400 mb-6 text-base">For growing medical practices that need more power.</p>
                <div className="text-4xl font-bold mb-8 text-white">
                  ₹9,999<span className="text-lg text-gray-400">/month</span>
                </div>

                <ul className="space-y-4 mb-10 text-left">
                  {[
                    "Patient Records up to 10,000",
                    "Up to 10 Healthcare Workflows",
                    "Advanced Practice Analytics",
                    "EMR Integration",
                    "Priority Healthcare Support",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <Check className="h-6 w-6 text-yellow-500" />
                      <span className="text-gray-300 text-base">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mb-8">
                  <div className="text-base text-yellow-500 font-medium mb-4">
                    Best for scaling medical practices that want to automate processes and manage patients efficiently.
                  </div>
                </div>

                <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black text-xl py-3">
                  Get Started
                </Button>
              </div>
            </Card>

            <Card className="p-10 relative bg-gradient-to-br from-gray-900/50 to-black/50 border-gray-800">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4 text-white">Hospital System</h3>
                <p className="text-gray-400 mb-6 text-base">For large healthcare organizations with custom needs.</p>
                <div className="text-4xl font-bold mb-8 text-white">Custom Pricing</div>

                <ul className="space-y-4 mb-10 text-left">
                  {[
                    "Unlimited Medical Staff",
                    "25,000+ Patient Records",
                    "Unlimited Healthcare Workflows",
                    "Custom Practice Dashboard",
                    "Full EMR Integration",
                    "Dedicated Healthcare Support",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <Check className="h-6 w-6 text-yellow-500" />
                      <span className="text-gray-300 text-base">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mb-8">
                  <div className="text-base text-yellow-500 font-medium mb-4">
                    Tailored solutions for healthcare systems working with large medical teams and complex patient workflows.
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full bg-transparent border-gray-700 text-white hover:bg-gray-800 text-xl py-3"
                >
                  Talk to Healthcare Sales
                </Button>
              </div>
            </Card>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-8">Why Choose Our Healthcare Platform Pricing?</h2>
            <p className="text-center text-base text-gray-400 mb-12 max-w-3xl mx-auto">
              Unlike traditional healthcare platforms, we don't charge for complexity you'll never use. Instead, our
              automation-first, AI-powered pricing model ensures you only pay for what helps your practice grow.
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white">Transparent monthly billing</h3>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white">No hidden costs</h3>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-purple-500" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white">Scales with your practice needs</h3>
              </div>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>

            <div className="max-w-3xl mx-auto space-y-4">
              {[
                {
                  question: "Can I try our healthcare platform for free before choosing a plan?",
                  answer: "Yes! We offer a free trial so you can explore all the core healthcare features before committing.",
                },
                {
                  question: "Can I upgrade or downgrade anytime?",
                  answer: "Absolutely. Our platform is flexible—scale up or down based on your practice needs.",
                },
                {
                  question: "Is my patient data safe and HIPAA compliant?",
                  answer:
                    "Yes. Our platform comes with enterprise-grade encryption, HIPAA compliance, and secure hosting to protect your patient data.",
                },
              ].map((faq, index) => (
                <Card key={index} className="bg-gray-900/50 border-gray-800">
                  <button
                    className="w-full p-6 text-left flex items-center justify-between"
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  >
                    <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-400 transition-transform ${openFaq === index ? "rotate-180" : ""}`}
                    />
                  </button>
                  {openFaq === index && (
                    <div className="px-6 pb-6">
                      <p className="text-lg text-gray-300">{faq.answer}</p>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>

          <div className="text-center bg-gradient-to-br from-yellow-900/20 to-orange-900/20 rounded-lg p-12 border border-gray-800">
            <h2 className="text-2xl font-bold mb-4">Automate. Care. Succeed.</h2>
            <p className="text-base text-gray-300 mb-8 max-w-2xl mx-auto">
              Choose the plan that fits your practice today—and scale effortlessly with our platform tomorrow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-base px-8 bg-yellow-500 hover:bg-yellow-600 text-black">
                Start Free Trial
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-base px-8 border-gray-700 text-white hover:bg-gray-800 bg-transparent"
              >
                See Healthcare Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Small Robot 3D Model Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-green-900/20 to-blue-900/20"></div>
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
              Choose Your Perfect Healthcare Plan
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our AI-powered pricing is designed to grow with your practice, offering the perfect balance of healthcare features and value.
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
