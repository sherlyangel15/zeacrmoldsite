"use client"

import { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { useGLTF, OrbitControls, Environment } from "@react-three/drei"
import type * as THREE from "three"

// Load 3D model from file
function Model3D({ modelPath }: { modelPath: string }) {
  const { scene } = useGLTF(modelPath)
  const modelRef = useRef<THREE.Group>()

  useFrame((state) => {
    if (modelRef.current) {
      modelRef.current.rotation.y = state.clock.elapsedTime * 0.2
    }
  })

  return <primitive object={scene} ref={modelRef} />
}

// Main component for loading 3D models
export default function ModelLoader({ modelPath }: { modelPath: string }) {
  return (
    <div className="w-full h-96">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        
        <Model3D modelPath={modelPath} />
        
        <Environment preset="studio" />
        <OrbitControls />
      </Canvas>
    </div>
  )
}
