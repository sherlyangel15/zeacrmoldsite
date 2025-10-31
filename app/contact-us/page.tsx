"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react"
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

export default function ContactUsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <MessageCircle className="w-16 h-16 text-yellow-500" />
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 text-balance">Let's Talk. We're Here to Help.</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto text-pretty">
              Have questions about ZeaCRM, need support, or just want to explore how automation can transform your
              business? Our team is only a message away.
            </p>
            <Button className="mt-8 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-3 text-lg">
              Send a Message
            </Button>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-8">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2 text-yellow-500">Email Us</h3>
                      <p className="text-lg text-gray-300 mb-1">For general inquiries, partnerships, and support:</p>
                      <p className="text-lg text-white font-medium">support@zeacrm.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2 text-yellow-500">Call Us</h3>
                      <p className="text-lg text-gray-300 mb-1">Sales & Support Team</p>
                      <p className="text-lg text-white font-medium">+91 94854 48291</p>
                      <p className="text-sm text-gray-500">(Mon-Fri, 10am-6pm IST)</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-black" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2 text-yellow-500">Office Address</h3>
                      <p className="text-lg text-gray-300">ZeaCRM HQ</p>
                      <p className="text-lg text-white">123 Business Avenue,</p>
                      <p className="text-lg text-white">Salem, Tamil Nadu, India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-900/50 rounded-lg p-6 border border-gray-800">
                <h3 className="text-lg font-semibold mb-4 text-yellow-500">Why Reach Out?</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <p className="text-base text-gray-300">Learn how ZeaCRM fits your business</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <p className="text-base text-gray-300">Request a partnership or collaboration</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <p className="text-base text-gray-300">Get help from our support experts</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <p className="text-base text-gray-300">Book a free consultation or demo</p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="p-8 bg-gray-900/50 border-gray-800">
              <div className="flex items-center space-x-3 mb-6">
                <MessageCircle className="w-6 h-6 text-yellow-500" />
                <h2 className="text-2xl font-bold">Get in Touch Instantly</h2>
              </div>
              <form className="space-y-6" id="contact-form">
                <div>
                  <label className="block text-base font-medium mb-2">Full Name*</label>
                  <Input className="bg-gray-800 border-gray-700 text-white" placeholder="Your full name" required />
                </div>
                <div>
                  <label className="block text-base font-medium mb-2">Email Address*</label>
                  <Input
                    type="email"
                    className="bg-gray-800 border-gray-700 text-white"
                    placeholder="your@company.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-base font-medium mb-2">Phone Number</label>
                  <Input type="tel" className="bg-gray-800 border-gray-700 text-white" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label className="block text-base font-medium mb-2">Company Name</label>
                  <Input className="bg-gray-800 border-gray-700 text-white" placeholder="Your company's name" />
                </div>
                <div>
                  <label className="block text-base font-medium mb-2">Message*</label>
                  <Textarea
                    className="bg-gray-800 border-gray-700 text-white min-h-32"
                    placeholder="How can we help you today?"
                    required
                  />
                </div>
                <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold text-lg">
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <MessageCircle className="w-12 h-12 text-pink-400" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Let's Automate Your Growth Together</h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-8">
            No matter your business size, ZeaCRM adapts to you. We'd love to hear your story and help you start
            automating smarter today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 text-lg">
              Request a Demo
            </Button>
            <Button
              variant="outline"
              className="border-gray-700 text-white hover:bg-gray-800 bg-transparent px-8 text-lg"
            >
              Start Free Trial
            </Button>
          </div>
        </div>
      </section>

      {/* Small Robot 3D Model Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-900/20 to-red-900/20"></div>
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-white">
              Get in Touch with Our AI Team
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Our intelligent support system is always ready to help you succeed with ZeaCRM.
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
