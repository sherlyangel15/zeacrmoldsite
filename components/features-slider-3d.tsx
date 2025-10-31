"use client"

import { useState, useRef, Suspense } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Environment, Text } from "@react-three/drei"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type * as THREE from "three"

// Simple placeholder components for commented out models
function TargetObject({ isActive }: { isActive: boolean }) {
  return (
    <group scale={isActive ? 1.2 : 1}>
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#4F46E5" />
      </mesh>
      <Text position={[0, 1.5, 0]} fontSize={0.3} color="#FFFFFF" anchorX="center" anchorY="middle">
        Intelligent Lead Scoring
      </Text>
    </group>
  )
}

function WorkflowObject({ isActive }: { isActive: boolean }) {
  return (
    <group scale={isActive ? 1.2 : 1}>
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#7C3AED" />
      </mesh>
      <Text position={[0, 1.5, 0]} fontSize={0.3} color="#FFFFFF" anchorX="center" anchorY="middle">
        Automated Workflows
      </Text>
    </group>
  )
}

function AnalyticsObject({ isActive }: { isActive: boolean }) {
  return (
    <group scale={isActive ? 1.2 : 1}>
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#EC4899" />
      </mesh>
      <Text position={[0, 1.5, 0]} fontSize={0.3} color="#FFFFFF" anchorX="center" anchorY="middle">
        Predictive Analytics
      </Text>
    </group>
  )
}

function CustomerObject({ isActive }: { isActive: boolean }) {
  return (
    <group scale={isActive ? 1.2 : 1}>
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#F59E0B" />
      </mesh>
      <Text position={[0, 1.5, 0]} fontSize={0.3} color="#FFFFFF" anchorX="center" anchorY="middle">
        360° Customer View
      </Text>
    </group>
  )
}

function CommunicationObject({ isActive }: { isActive: boolean }) {
  return (
    <group scale={isActive ? 1.2 : 1}>
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#10B981" />
      </mesh>
      <Text position={[0, 1.5, 0]} fontSize={0.3} color="#FFFFFF" anchorX="center" anchorY="middle">
        Multi-Channel Communication
      </Text>
    </group>
  )
}

function IntegrationObject({ isActive }: { isActive: boolean }) {
  return (
    <group scale={isActive ? 1.2 : 1}>
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#00FF00" />
      </mesh>
      <Text position={[0, 1.5, 0]} fontSize={0.3} color="#FFFFFF" anchorX="center" anchorY="middle">
        Smart Integrations
      </Text>
    </group>
  )
}

const features = [
  {
    name: "Intelligent Lead Scoring",
    description:
      "AI automatically evaluates and prioritizes leads based on conversion probability and behavioral patterns.",
    component: TargetObject,
  },
  {
    name: "Automated Workflows",
    description: "Create sophisticated automation sequences that nurture leads and manage customer communications.",
    component: WorkflowObject,
  },
  {
    name: "Predictive Analytics",
    description: "Forecast sales trends and discover growth opportunities with advanced AI-driven insights.",
    component: AnalyticsObject,
  },
  {
    name: "360° Customer View",
    description: "Complete customer profiles with interaction history, preferences, and predictive lifetime value.",
    component: CustomerObject,
  },
  {
    name: "Multi-Channel Communication",
    description: "Unified inbox with AI-powered response suggestions across all communication channels.",
    component: CommunicationObject,
  },
  {
    name: "Smart Integrations",
    description: "Seamlessly connect with 100+ business tools and platforms for complete workflow automation.",
    component: IntegrationObject,
  },
]

export default function FeaturesSlider3D() {
  const [currentFeature, setCurrentFeature] = useState(0)

  const nextFeature = () => {
    setCurrentFeature((prev) => (prev + 1) % features.length)
  }

  const prevFeature = () => {
    setCurrentFeature((prev) => (prev - 1 + features.length) % features.length)
  }

  const CurrentFeatureComponent = features[currentFeature].component

  return (
    <div className="relative">
      {/* 3D Canvas */}
      <div className="h-[600px] w-full mb-8">
        <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.4} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <pointLight position={[-10, -10, -5]} intensity={0.5} color="#4F46E5" />
            <pointLight position={[10, -10, 5]} intensity={0.5} color="#EC4899" />
            <spotLight position={[0, 10, 0]} intensity={0.8} color="#FFD700" />

            <CurrentFeatureComponent isActive={true} />

            <Environment preset="night" />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
          </Suspense>
        </Canvas>
      </div>

      {/* Feature Info */}
      <div className="text-center mb-8">
        <h3 className="text-3xl font-bold text-white mb-4">{features[currentFeature].name}</h3>
        <p className="text-xl text-white/80 max-w-2xl mx-auto">{features[currentFeature].description}</p>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <Button
          variant="outline"
          size="lg"
          onClick={prevFeature}
          className="border-primary text-primary hover:bg-primary hover:text-black bg-transparent"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        <div className="flex gap-2">
          {features.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentFeature(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentFeature ? "bg-primary scale-125" : "bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        <Button
          variant="outline"
          size="lg"
          onClick={nextFeature}
          className="border-primary text-primary hover:bg-primary hover:text-black bg-transparent"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      {/* Feature Names List */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {features.map((feature, index) => (
          <button
            key={index}
            onClick={() => setCurrentFeature(index)}
            className={`p-4 rounded-lg border transition-all duration-300 text-left ${
              index === currentFeature
                ? "border-primary bg-primary/10 text-primary"
                : "border-white/20 text-white/70 hover:border-white/40 hover:text-white"
            }`}
          >
            <div className="font-semibold text-sm">{feature.name}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
