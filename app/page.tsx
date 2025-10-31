"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Target, BarChart3, Users, MessageCircle, LinkIcon } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Canvas, useFrame, useLoader } from "@react-three/fiber"
import { OrbitControls, Environment, Sphere } from "@react-three/drei"
import * as THREE from "three"
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js"
import { OBJLoader } from "three/examples/jsm/loaders/OBJLoader.js"
import { Suspense, useRef, useEffect, useState } from "react"

// Custom useGLTF hook to avoid drei dependency issues
function useGLTF(url: string) {
  const gltf = useLoader(GLTFLoader, url)
  return gltf
}

// Custom useOBJ hook for OBJ model loading
function useOBJ(url: string) {
  const obj = useLoader(OBJLoader, url)
  return obj
}
// import FeaturesSlider3D from "@/components/features-slider-3d"
import Example3DObject from "@/components/example-3d-object"

// Orbiting Data Particles Component
function OrbitingParticles() {
  const particlesRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (particlesRef.current) {
      const time = state.clock.elapsedTime
      // Orbit around the robot with different speeds for each particle
      particlesRef.current.children.forEach((child, index) => {
        const orbitSpeed = 0.2 + (index * 0.05) // Different speeds for each particle
        const radius = 3 + (index * 0.15) // Different orbital distances
        const angle = time * orbitSpeed + (index * Math.PI / 6)
        
        child.position.x = Math.cos(angle) * radius
        child.position.z = Math.sin(angle) * radius
        child.position.y = Math.sin(time * 1.5 + index * 0.3) * 0.8 // Vertical floating
      })
    }
  })

  return (
    <group ref={particlesRef}>
      {[...Array(20)].map((_, index) => {
        const colors = ["#4F46E5", "#EC4899", "#FFD700", "#10B981", "#F59E0B", "#7C3AED"]
        const colorIndex = index % colors.length
        const size = 0.05 + (index % 3) * 0.03 // Varying sizes
        
        return (
          <mesh key={index}>
            <sphereGeometry args={[size, 8, 8]} />
            <meshStandardMaterial 
              color={colors[colorIndex]} 
              emissive={colors[colorIndex]}
              emissiveIntensity={0.2 + (index % 2) * 0.1}
            />
          </mesh>
        )
      })}
    </group>
  )
}


// Cute Robot 3D Model Component
// Credits: Based on the "Cute Robot" model from https://github.com/sherlyangel15/3dmodel/tree/main/cute_robot
// License: Check LICENSE file in the repository for specific attribution requirements
function CuteRobot({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
  // Direct GitHub access
  const modelUrl = 'https://raw.githubusercontent.com/sherlyangel15/3dmodel/main/cute_robot/scene.gltf'
  
  try {
    const { scene, animations } = useGLTF(modelUrl)
    const modelRef = useRef<THREE.Group>(null)
    const mixerRef = useRef<THREE.AnimationMixer | null>(null)
    
    console.log('CuteRobot loaded successfully:', { 
      scene: scene ? 'loaded' : 'null', 
      animations: animations?.length || 0,
      modelUrl: modelUrl,
      sceneChildren: scene?.children?.length || 0
    })
    
    // Test if scene has meshes
    if (scene) {
      console.log('CuteRobot scene children:', scene.children.map(child => ({
        type: child.type,
        name: child.name,
        visible: child.visible
      })))
    }

    useEffect(() => {
      if (animations && animations.length > 0 && modelRef.current) {
        // Create animation mixer for built-in animations
        mixerRef.current = new THREE.AnimationMixer(modelRef.current!)
        
        // Play all available animations from the bin file with delays
        animations.forEach((clip, index) => {
          console.log(`Playing animation ${index}:`, clip.name, 'Duration:', clip.duration)
          const action = mixerRef.current!.clipAction(clip)
          action.setLoop(THREE.LoopRepeat, Infinity) // Loop the animation
          action.setEffectiveWeight(1.0) // Ensure full weight
          action.setDuration(clip.duration * 2) // Slow down animation by 2x
          
          // Add random delay after each loop
          const playWithDelay = () => {
            action.play()
            setTimeout(() => {
              action.stop()
              const randomDelay = Math.random() * 2000 + 500 // Random delay between 0.5-2.5 seconds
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
        rotation={[0, Math.PI + Math.PI/4 + Math.PI/18 + Math.PI/18, 0]} // Face the camera and turn 65 degrees left
      >
        <primitive object={scene.clone()} />
        {/* Debug: Add a visible test sphere to see if the component is rendering */}
        <mesh position={[0, 2, 0]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshBasicMaterial color="red" />
        </mesh>
      </group>
    )
  } catch (error) {
    console.error('Failed to load Cute Robot model:', error)
    // Return null instead of a box to prevent showing fallback
    return null
  }
}

// Small Robot 3D Model Component
// Credits: Based on the "Small Robot" model from https://github.com/sherlyangel15/3dmodel/tree/main/small_robot
// License: Check LICENSE file in the repository for specific attribution requirements
function SmallRobot({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
  // Direct GitHub access
  const modelUrl = 'https://raw.githubusercontent.com/sherlyangel15/3dmodel/main/small_robot/scene.gltf'
  
  try {
    const { scene, animations } = useGLTF(modelUrl)
    const modelRef = useRef<THREE.Group>(null)
    const mixerRef = useRef<THREE.AnimationMixer | null>(null)
    
    console.log('SmallRobot loaded successfully:', { scene, animations: animations?.length || 0 })

    useEffect(() => {
      if (animations && animations.length > 0 && modelRef.current) {
        // Create animation mixer for built-in animations
        mixerRef.current = new THREE.AnimationMixer(modelRef.current!)
        
        // Play all available animations from the bin file with random delays
        animations.forEach((clip, index) => {
          console.log(`Playing animation ${index}:`, clip.name, 'Duration:', clip.duration)
          const action = mixerRef.current!.clipAction(clip)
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
        <primitive object={scene.clone()} />
        {/* Debug: Add a visible test sphere to see if the component is rendering */}
        <mesh position={[0, 2, 0]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshBasicMaterial color="red" />
        </mesh>
      </group>
    )
  } catch (error) {
    console.error('Failed to load Small Robot model:', error)
    console.error('SmallRobot error details:', error instanceof Error ? error.message : 'Unknown error')
    // Return a simple animated cube as fallback
    return (
      <mesh position={position} scale={scale}>
        <boxGeometry args={[0.8, 1.2, 0.6]} />
        <meshStandardMaterial color="#FF6B6B" />
      </mesh>
    )
  }
}

// Animated Robot SDC 3D Model Component
// Credits: Based on the "Animated Robot SDC" model from https://github.com/sherlyangel15/3dmodel/tree/main/animated_robot_sdc
// License: Check LICENSE file in the repository for specific attribution requirements
function AnimatedRobotSDC({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
  const modelUrl = 'https://raw.githubusercontent.com/sherlyangel15/3dmodel/main/animated_robot_sdc/scene.gltf'
  
  try {
    const { scene, animations } = useGLTF(modelUrl)
    const modelRef = useRef<THREE.Group>(null)
    const mixerRef = useRef<THREE.AnimationMixer | null>(null)
    
    console.log('AnimatedRobotSDC loaded:', { scene, animations: animations?.length || 0 })

    useEffect(() => {
      if (animations && animations.length > 0 && modelRef.current) {
        // Create animation mixer for built-in animations
        mixerRef.current = new THREE.AnimationMixer(modelRef.current!)
        
        // Play all available animations from the bin file
        animations.forEach((clip) => {
          const action = mixerRef.current!.clipAction(clip)
          action.setLoop(THREE.LoopRepeat, Infinity) // Loop the animation
          action.play()
        })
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
        rotation={[0, Math.PI + Math.PI/2, 0]} // Face the camera and rotate 90 degrees left
      >
        <primitive object={scene.clone()} />
        {/* Debug: Add a visible test sphere to see if the component is rendering */}
        <mesh position={[0, 2, 0]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshBasicMaterial color="red" />
        </mesh>
      </group>
    )
  } catch (error) {
    console.error('Failed to load Animated Robot SDC model:', error)
    // Return null instead of a box to prevent showing fallback
    return null
  }
}

// Girl 3D Model Component
// Credits: Girl model from Vercel hosting
// Model File: 19girl.obj
// URL: http://3dmodel-two.vercel.app/19girl.obj
// License: Check model source for specific license terms
function Girl3DModel({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
  // Girl model from Vercel
  const modelUrl = 'http://3dmodel-two.vercel.app/19girl.obj'
  
  try {
    const obj = useOBJ(modelUrl)
    const modelRef = useRef<THREE.Group>(null)
    
    console.log('Girl model loaded successfully:', { obj, children: obj?.children?.length || 0 })

    useFrame((state) => {
      const time = state.clock.getElapsedTime()
      
      if (modelRef.current) {
        // Gentle floating animation
        modelRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.1
        modelRef.current.rotation.y = Math.sin(time * 0.2) * 0.1
        modelRef.current.position.x = position[0] + Math.sin(time * 0.3) * 0.05
      }
    })

    return (
      <group 
        ref={modelRef} 
        position={position} 
        scale={scale}
      >
        <primitive object={obj.clone()} />
      </group>
    )
  } catch (error) {
    console.error('Failed to load Girl model:', error)
    console.error('Error details:', error instanceof Error ? error.message : 'Unknown error')
    // Fallback to a simple cube if model fails to load
    return (
      <mesh position={position} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#FFB6C1" />
      </mesh>
    )
  }
}

// 3D Dancing Robot Component
function DancingRobot({ position, scale = 1, color = "#FFD700", isCenter = false }: { position: [number, number, number], scale?: number, color?: string, isCenter?: boolean }) {
  const robotRef = useRef<THREE.Group>(null)
  const leftArmRef = useRef<THREE.Group>(null)
  const rightArmRef = useRef<THREE.Group>(null)
  const headRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    if (robotRef.current) {
      // Main body floating animation
      robotRef.current.position.y = position[1] + Math.sin(time * 2) * 0.1

      // Dancing rotation for center robot
      if (isCenter) {
        robotRef.current.rotation.y = Math.sin(time * 1.5) * 0.2
      }
    }

    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = Math.sin(time * 3) * 0.8 + 0.5
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z = -Math.sin(time * 3) * 0.8 - 0.5
    }

    // Head bobbing
    if (headRef.current) {
      headRef.current.rotation.x = Math.sin(time * 4) * 0.1
    }
  })

  return (
    <group ref={robotRef} position={position} scale={scale}>
      {/* Robot Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.8, 1.2, 0.6]} />
        <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Robot Head */}
      <group ref={headRef} position={[0, 0.8, 0]}>
        <mesh>
          <boxGeometry args={[0.6, 0.6, 0.6]} />
          <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
        </mesh>

        {/* Eyes */}
        <mesh position={[-0.15, 0.1, 0.31]}>
          <sphereGeometry args={[0.08]} />
          <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0.15, 0.1, 0.31]}>
          <sphereGeometry args={[0.08]} />
          <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.5} />
        </mesh>

        {/* Antenna */}
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.3]} />
          <meshStandardMaterial color="#ff0000" />
        </mesh>
        <mesh position={[0, 0.6, 0]}>
          <sphereGeometry args={[0.05]} />
          <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.3} />
        </mesh>
      </group>

      {/* Left Arm - Dancing */}
      <group ref={leftArmRef} position={[-0.5, 0.3, 0]}>
        <mesh>
          <cylinderGeometry args={[0.08, 0.08, 0.6]} />
          <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
        </mesh>
        {/* Hand */}
        <mesh position={[0, -0.4, 0]}>
          <sphereGeometry args={[0.12]} />
          <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
        </mesh>
      </group>

      {/* Right Arm - Dancing */}
      <group ref={rightArmRef} position={[0.5, 0.3, 0]}>
        <mesh>
          <cylinderGeometry args={[0.08, 0.08, 0.6]} />
          <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
        </mesh>
        {/* Hand */}
        <mesh position={[0, -0.4, 0]}>
          <sphereGeometry args={[0.12]} />
          <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
        </mesh>
      </group>

      {/* Legs */}
      <mesh position={[-0.2, -0.8, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.6]} />
        <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
      </mesh>
      <mesh position={[0.2, -0.8, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.6]} />
        <meshStandardMaterial color={color} metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Feet */}
      <mesh position={[-0.2, -1.2, 0.1]}>
        <boxGeometry args={[0.15, 0.1, 0.3]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      <mesh position={[0.2, -1.2, 0.1]}>
        <boxGeometry args={[0.15, 0.1, 0.3]} />
        <meshStandardMaterial color="#333" />
      </mesh>
    </group>
  )
}

// Fox Woman 3D Model Component
function FoxWoman({ position, scale = 0.8 }: { position: [number, number, number], scale?: number }) {
  const { scene } = useGLTF('https://raw.githubusercontent.com/sherlyangel15/3dmodel/main/fox_woman_version_1.glb')
  const modelRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    
    if (modelRef.current) {
      modelRef.current.position.y = position[1] + Math.sin(time * 1.5) * 0.05
      modelRef.current.rotation.y = Math.sin(time * 0.5) * 0.1
    }
  })

  return (
    <group ref={modelRef} position={position} scale={scale}>
      <primitive object={scene} />
    </group>
  )
}

// Robot Animation 3D Model Component
// Credits: Animated Robot model from Vercel hosting
// Model File: robotAnimation.glb
// URL: http://3dmodel-two.vercel.app/robotAnimation.glb
// License: Check model source for specific license terms
function RobotAnimation({ position, scale = 0.8 }: { position: [number, number, number], scale?: number }) {
  // Robot Animation model from Vercel
  const modelUrl = 'http://3dmodel-two.vercel.app/robotAnimation.glb'
  
  try {
    const { scene, animations } = useGLTF(modelUrl)
    const modelRef = useRef<THREE.Group>(null)
    const mixerRef = useRef<THREE.AnimationMixer | null>(null)
    const [isHovered, setIsHovered] = useState(false)
    
    console.log('RobotAnimation loaded successfully:', { scene, animations: animations?.length || 0 })

    useEffect(() => {
      if (animations && animations.length > 0 && modelRef.current) {
        // Create animation mixer for built-in animations
        mixerRef.current = new THREE.AnimationMixer(modelRef.current)
        
        // Play all available animations
        animations.forEach((clip) => {
          console.log(`Playing RobotAnimation:`, clip.name, 'Duration:', clip.duration)
          const action = mixerRef.current!.clipAction(clip)
          action.setLoop(THREE.LoopRepeat, Infinity) // Loop the animation
          action.play()
        })
      }
    }, [animations])

    useFrame((state, delta) => {
      const time = state.clock.getElapsedTime()
      
      if (modelRef.current) {
        // Update animation mixer if it exists
        if (mixerRef.current) {
          mixerRef.current.update(delta)
        }
        
        // Add some floating animation
        modelRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.1
        modelRef.current.rotation.y = Math.sin(time * 0.3) * 0.1
      }
    })

    return (
      <group 
        ref={modelRef} 
        position={position} 
        scale={scale}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
      >
        <primitive object={scene.clone()} />
        {/* Debug: Add a visible test sphere to see if the component is rendering */}
        <mesh position={[0, 2, 0]}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshBasicMaterial color="red" />
        </mesh>
      </group>
    )
  } catch (error) {
    console.error('Failed to load RobotAnimation model:', error)
    console.error('RobotAnimation error details:', error instanceof Error ? error.message : 'Unknown error')
    // Fallback to a simple cube if model fails to load
    return (
      <mesh position={position} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#ff6b6b" />
      </mesh>
    )
  }
}


// Robot Playground Model Component - Static Model Only
function RobotPlaygroundModel({ position, scale = 2.0 }: { position: [number, number, number], scale?: number }) {
  const modelUrl = '/models/robot_playground/scene.gltf'
  
  try {
    const { scene } = useGLTF(modelUrl)
    const modelRef = useRef<THREE.Group>(null)
    
    console.log('RobotPlaygroundModel loaded:', { 
      scene: scene ? 'loaded' : 'null', 
      children: scene?.children?.length || 0,
      scale: scale
    })
    
    useFrame((state) => {
      if (modelRef.current) {
        // Gentle floating animation only
        const time = state.clock.getElapsedTime()
        modelRef.current.position.y = position[1] + Math.sin(time * 0.5) * 0.03
        modelRef.current.rotation.y = Math.sin(time * 0.1) * 0.05
      }
    })

    return (
      <group ref={modelRef} position={position} scale={scale}>
        <primitive object={scene.clone()} />
        {/* Debug sphere to see if component is rendering */}
        <mesh position={[0, 2, 0]}>
          <sphereGeometry args={[0.2, 8, 8]} />
          <meshBasicMaterial color="red" />
        </mesh>
      </group>
    )
  } catch (error) {
    console.error('Failed to load RobotPlaygroundModel:', error)
    return (
      <mesh position={position} scale={scale}>
        <boxGeometry args={[2, 2, 2]} />
        <meshStandardMaterial color="#4A90E2" />
      </mesh>
    )
  }
}

// Robot Playground GLB Model Component
function RobotPlaygroundGLB({ position, scale = 1.5 }: { position: [number, number, number], scale?: number }) {
  const modelUrl = 'http://3dmodel-two.vercel.app/robot_playground.glb'
  
  try {
    const { scene, animations } = useGLTF(modelUrl)
    const modelRef = useRef<THREE.Group>(null)
    const mixerRef = useRef<THREE.AnimationMixer | null>(null)
    
    useEffect(() => {
      if (animations && animations.length > 0 && modelRef.current) {
        // Create animation mixer for built-in animations
        mixerRef.current = new THREE.AnimationMixer(modelRef.current)
        
        // Play all available animations
        animations.forEach((clip) => {
          const action = mixerRef.current!.clipAction(clip)
          action.setLoop(THREE.LoopRepeat, Infinity) // Loop the animation
          action.play()
        })
      }
    }, [animations])

    useFrame((state, delta) => {
      if (modelRef.current) {
        // Update animation mixer to play animations
        if (mixerRef.current) {
          mixerRef.current.update(delta)
        }
      }
    })
    
    return (
      <group ref={modelRef} position={position} scale={scale}>
        <primitive object={scene} />
      </group>
    )
  } catch (error) {
    console.error('Failed to load RobotPlaygroundGLB:', error)
    return null
  }
}

// Healthcare Business Model Component
function HealthcareBusinessModel({ position, scale = 1.2 }: { position: [number, number, number], scale?: number }) {
  const modelUrl = '/models/robot_playground/scene.gltf'
  
  try {
    const { scene } = useGLTF(modelUrl)
    
    console.log('HealthcareBusinessModel loaded:', { 
      scene: scene ? 'loaded' : 'null', 
      children: scene?.children?.length || 0,
      scale: scale
    })

    // Clone the scene and fix materials
    const clonedScene = scene.clone()
    
    // Traverse the scene and fix materials
    clonedScene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        // Ensure geometry is valid
        if (child.geometry) {
          // Compute bounding sphere to ensure geometry is valid
          child.geometry.computeBoundingSphere()
          
          // Apply a solid material without textures
          child.material = new THREE.MeshStandardMaterial({
            color: '#4A90E2',
            metalness: 0.3,
            roughness: 0.4,
            side: THREE.DoubleSide // Ensure both sides are rendered
          })
        }
      }
    })

    return (
      <group position={position} scale={scale}>
        <primitive object={clonedScene} />
      </group>
    )
  } catch (error) {
    console.error('Failed to load HealthcareBusinessModel:', error)
    return (
      <mesh position={position} scale={scale}>
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshStandardMaterial color="#4A90E2" />
      </mesh>
    )
  }
}

// Working Robot Component (with laptop)
function WorkingRobot({ position, scale = 0.8 }: { position: [number, number, number], scale?: number }) {
  const robotRef = useRef<THREE.Group>(null)
  const leftArmRef = useRef<THREE.Group>(null)
  const rightArmRef = useRef<THREE.Group>(null)

  useFrame((state) => {
    const time = state.clock.getElapsedTime()

    if (robotRef.current) {
      robotRef.current.position.y = position[1] + Math.sin(time * 1.5) * 0.05
    }

    if (leftArmRef.current) {
      leftArmRef.current.rotation.x = Math.sin(time * 5) * 0.2 - 0.3
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = Math.sin(time * 5 + 1) * 0.2 - 0.3
    }
  })

  return (
    <group ref={robotRef} position={position} scale={scale}>
      {/* Robot Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.8, 1.2, 0.6]} />
        <meshStandardMaterial color="#4A90E2" metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Robot Head */}
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial color="#4A90E2" metalness={0.3} roughness={0.4} />
      </mesh>

      {/* Eyes */}
      <mesh position={[-0.15, 0.9, 0.31]}>
        <sphereGeometry args={[0.08]} />
        <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.15, 0.9, 0.31]}>
        <sphereGeometry args={[0.08]} />
        <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.5} />
      </mesh>

      {/* Working Arms */}
      <group ref={leftArmRef} position={[-0.5, 0.3, 0]}>
        <mesh>
          <cylinderGeometry args={[0.08, 0.08, 0.6]} />
          <meshStandardMaterial color="#4A90E2" metalness={0.3} roughness={0.4} />
        </mesh>
      </group>

      <group ref={rightArmRef} position={[0.5, 0.3, 0]}>
        <mesh>
          <cylinderGeometry args={[0.08, 0.08, 0.6]} />
          <meshStandardMaterial color="#4A90E2" metalness={0.3} roughness={0.4} />
        </mesh>
      </group>

      {/* Laptop */}
      <mesh position={[0, -0.3, 0.4]} rotation={[-0.2, 0, 0]}>
        <boxGeometry args={[0.6, 0.4, 0.05]} />
        <meshStandardMaterial color="#333" />
      </mesh>
      <mesh position={[0, -0.1, 0.2]} rotation={[-1.3, 0, 0]}>
        <boxGeometry args={[0.6, 0.4, 0.05]} />
        <meshStandardMaterial color="#000" />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.2, -0.8, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.6]} />
        <meshStandardMaterial color="#4A90E2" metalness={0.3} roughness={0.4} />
      </mesh>
      <mesh position={[0.2, -0.8, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.6]} />
        <meshStandardMaterial color="#4A90E2" metalness={0.3} roughness={0.4} />
      </mesh>
    </group>
  )
}

function Model3D() {
  const ringRef1 = useRef<THREE.Group>(null)
  const ringRef2 = useRef<THREE.Group>(null)
  const ringRef3 = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (ringRef1.current) {
      ringRef1.current.rotation.z += 0.01
      ringRef1.current.rotation.x += 0.005
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.y += 0.008
      ringRef2.current.rotation.z -= 0.006
    }
    if (ringRef3.current) {
      ringRef3.current.rotation.x += 0.012
      ringRef3.current.rotation.y -= 0.004
    }
  })

  return (
    <group scale={0.7}>
      <Sphere position={[0, 0, 0]} scale={2.5} args={[1, 64, 64]}>
        <meshStandardMaterial color="#fbbf24" metalness={0.3} roughness={0.2} />
      </Sphere>
      <Sphere position={[0, 0, 0]} scale={2.6} args={[1, 32, 32]}>
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.1} side={2} />
      </Sphere>

      <group ref={ringRef1}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.8, 0.018, 8, 100]} />
          <meshStandardMaterial color="#f59e0b" transparent opacity={0.8} />
        </mesh>
      </group>

      <group ref={ringRef2}>
        <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[3.0, 0.015, 8, 100]} />
          <meshStandardMaterial color="#fbbf24" transparent opacity={0.6} />
        </mesh>
      </group>

      <group ref={ringRef3}>
        <mesh rotation={[Math.PI / 6, Math.PI / 3, Math.PI / 4]}>
          <torusGeometry args={[3.2, 0.012, 8, 100]} />
          <meshStandardMaterial color="#f97316" transparent opacity={0.4} />
        </mesh>
      </group>

      <group>
        <mesh rotation={[Math.PI / 4, Math.PI / 6, 0]}>
          <torusGeometry args={[2.9, 0.01, 8, 100]} />
          <meshStandardMaterial color="#eab308" transparent opacity={0.3} />
        </mesh>
        <mesh rotation={[Math.PI / 8, Math.PI / 2, Math.PI / 3]}>
          <torusGeometry args={[3.1, 0.008, 8, 100]} />
          <meshStandardMaterial color="#f59e0b" transparent opacity={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 5, Math.PI / 7, Math.PI / 2]}>
          <torusGeometry args={[3.3, 0.006, 8, 100]} />
          <meshStandardMaterial color="#f97316" transparent opacity={0.15} />
        </mesh>
      </group>
    </group>
  )
}

export default function ZeaCRMLandingPage() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const characterSectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (characterSectionRef.current) {
        const section = characterSectionRef.current
        const rect = section.getBoundingClientRect()
        const windowHeight = window.innerHeight
        const sectionHeight = section.offsetHeight

        const sectionTop = rect.top
        const sectionBottom = rect.bottom

        const startPoint = windowHeight
        const endPoint = -sectionHeight
        const totalDistance = startPoint - endPoint
        const currentPosition = sectionTop

        let progress = (startPoint - currentPosition) / totalDistance
        progress = Math.max(0, Math.min(1, progress))

        setScrollProgress(progress)
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-black text-white">
      <Header />

      {/* Hero Section */}
      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>

        <div className="absolute top-0 right-0 w-1/2 h-full flex items-center justify-center">
          <img
            src="/images/hero.png"
            alt="Healthcare Professional Character"
            className="w-[180%] h-[180%] object-contain"
            style={{
              filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.1))',
              // filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.1)) contrast(1.2) brightness(1.1) saturate(1.1) sharpness(50)',
              imageRendering: 'crisp-edges'
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-6 items-center">
            <div className="lg:pr-16 max-w-2xl">
              <h1 className="text-4xl lg:text-5xl font-bold mb-8 text-balance text-white">
                Transform Your Business with AI-Powered CRM Solutions
              </h1>
              <p className="text-xl text-gray-300 mb-10 max-w-2xl text-pretty leading-relaxed">
                Experience the future of customer relationship management with ZeaCRM's intelligent AI assistants that
                work 24/7 to grow your business, nurture leads, and delight customers.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 mb-10">
                <Button
                  size="lg"
                  className="text-xl px-10 py-4 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold shadow-lg shadow-yellow-500/25 animate-pulse hover:animate-none"
                >
                  Start Free Trial
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-xl px-10 py-4 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black bg-transparent"
                >
                  Watch Demo
                </Button>
              </div>
              <div className="flex items-center space-x-8 text-base text-gray-300">
                <div className="flex items-center space-x-3 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center space-x-3 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                  <span>14-day free trial</span>
                </div>
                <div className="flex items-center space-x-3 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                  <span>Setup in 5 minutes</span>
                </div>
              </div>
            </div>
            <div className="relative z-10"></div>
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-20 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-pink-900/20"></div>
        <div className="container mx-auto px-4 text-center relative max-w-6xl">
          <h2 className="text-3xl lg:text-4xl font-bold max-w-5xl mx-auto text-balance mb-10 text-white">
            The Complete Business Platform That Revolutionizes Healthcare Operations
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto mb-16 leading-relaxed">
            From appointment scheduling to patient management, our all-in-one platform streamlines healthcare operations 
            while serving businesses across all industries. Track doctor availability, manage patient flow, and automate 
            your entire practice with AI-powered intelligence.
          </p>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="text-center p-8 rounded-lg border border-yellow-500/20 bg-gradient-to-b from-yellow-500/5 to-transparent hover:scale-105 hover:border-yellow-500/40 transition-all duration-300 group">
              <div className="text-3xl font-bold text-yellow-500 mb-4 group-hover:animate-bounce">75%</div>
              <div className="text-white text-lg">Reduction in Wait Times</div>
            </div>
            <div className="text-center p-8 rounded-lg border border-yellow-500/20 bg-gradient-to-b from-yellow-500/5 to-transparent hover:scale-105 hover:border-yellow-500/40 transition-all duration-300 group">
              <div className="text-3xl font-bold text-yellow-500 mb-4 group-hover:animate-bounce">90%</div>
              <div className="text-white text-lg">Patient Satisfaction</div>
            </div>
            <div className="text-center p-8 rounded-lg border border-yellow-500/20 bg-gradient-to-b from-yellow-500/5 to-transparent hover:scale-105 hover:border-yellow-500/40 transition-all duration-300 group">
              <div className="text-3xl font-bold text-yellow-500 mb-4 group-hover:animate-bounce">5,000+</div>
              <div className="text-white text-lg">Healthcare Providers</div>
            </div>
            <div className="text-center p-8 rounded-lg border border-yellow-500/20 bg-gradient-to-b from-yellow-500/5 to-transparent hover:scale-105 hover:border-yellow-500/40 transition-all duration-300 group">
              <div className="text-3xl font-bold text-yellow-500 mb-4 group-hover:animate-bounce">HIPAA</div>
              <div className="text-white text-lg">Compliant & Secure</div>
            </div>
          </div>

          {/* 3D Model Center */}
          <div className="mt-18 flex justify-center">
            <div className="w-full max-w-[800px] h-[600px]">
              <Canvas camera={{ position: [0, 2, 6], fov: 50 }} style={{ background: "transparent" }}>
                <Suspense fallback={null}>
                  <ambientLight intensity={0.6} />
                  <directionalLight position={[10, 10, 5]} intensity={1} />
                  <RobotPlaygroundGLB position={[0, -1.5, 0]} scale={1.9} />
                  <Environment preset="studio" />
                  <OrbitControls enableZoom={false} enablePan={true} enableRotate={true} />
                </Suspense>
              </Canvas>
            </div>
          </div>

        </div>
      </section>


      {/* AI Assistants Showcase */}
      <section className="py-20 bg-gradient-to-br from-card/30 to-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-2xl lg:text-3xl font-bold mb-6 text-balance text-white">
              They understand your practice.
              <br />
              Just like real medical staff.
            </h2>
            <p className="text-xl text-white max-w-3xl mx-auto">
              Our AI learns your healthcare practice patterns, doctor schedules, and patient preferences. The more 
              information they have about your practice, the better they can optimize your operations and patient care.
            </p>
          </div>

          <div className="mt-30"></div>

          <style jsx>{`
            @keyframes orbit1 {
              from { transform: translate(-50%, -50%) rotate(0deg) translateX(420px) rotate(0deg); }
              to { transform: translate(-50%, -50%) rotate(360deg) translateX(420px) rotate(-360deg); }
            }
            @keyframes orbit2 {
              from { transform: translate(-50%, -50%) rotate(45deg) translateX(420px) rotate(-45deg); }
              to { transform: translate(-50%, -50%) rotate(405deg) translateX(420px) rotate(-405deg); }
            }
            @keyframes orbit3 {
              from { transform: translate(-50%, -50%) rotate(90deg) translateX(420px) rotate(-90deg); }
              to { transform: translate(-50%, -50%) rotate(450deg) translateX(420px) rotate(-450deg); }
            }
            @keyframes orbit4 {
              from { transform: translate(-50%, -50%) rotate(135deg) translateX(420px) rotate(-135deg); }
              to { transform: translate(-50%, -50%) rotate(495deg) translateX(420px) rotate(-495deg); }
            }
            @keyframes orbit5 {
              from { transform: translate(-50%, -50%) rotate(180deg) translateX(420px) rotate(-180deg); }
              to { transform: translate(-50%, -50%) rotate(540deg) translateX(420px) rotate(-540deg); }
            }
            @keyframes orbit6 {
              from { transform: translate(-50%, -50%) rotate(225deg) translateX(420px) rotate(-225deg); }
              to { transform: translate(-50%, -50%) rotate(585deg) translateX(420px) rotate(-585deg); }
            }
            @keyframes orbit7 {
              from { transform: translate(-50%, -50%) rotate(270deg) translateX(420px) rotate(-270deg); }
              to { transform: translate(-50%, -50%) rotate(630deg) translateX(420px) rotate(-630deg); }
            }
            @keyframes orbit8 {
              from { transform: translate(-50%, -50%) rotate(315deg) translateX(420px) rotate(-315deg); }
              to { transform: translate(-50%, -50%) rotate(675deg) translateX(420px) rotate(-675deg); }
            }
            .orbit-1 { animation: orbit1 20s linear infinite; }
            .orbit-2 { animation: orbit2 20s linear infinite; }
            .orbit-3 { animation: orbit3 20s linear infinite; }
            .orbit-4 { animation: orbit4 20s linear infinite; }
            .orbit-5 { animation: orbit5 20s linear infinite; }
            .orbit-6 { animation: orbit6 20s linear infinite; }
            .orbit-7 { animation: orbit7 20s linear infinite; }
            .orbit-8 { animation: orbit8 20s linear infinite; }
          `}</style>

          <div className="relative max-w-6xl mx-auto min-h-[800px] flex items-center justify-center leading-7">
            {/* Central AI Character with Logo */}
            <div className="relative z-10">
              <div className="rounded-full bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center border-4 border-primary/30 w-[350px] h-[350px]">
                <div className="rounded-full bg-gradient-to-br from-primary to-amber-400 flex items-center justify-center shadow-2xl text-accent-foreground opacity-100 w-[250px] h-[250px]">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/68c6c410024cf8ec47d6e3a7%281%29-ed04HyOp0NqvuXHyBLcw1x5Y1FpfVS.png"
                    alt="ZeaCRM Logo"
                    className="object-contain bg-background rounded-full h-[100px] px-5 w-[200px]"
                  />
                </div>
              </div>
            </div>

            {/* Connected Elements with Orbital Animation */}
            {/* Top Center - Doctor Availability */}
            <div className="absolute top-1/2 left-1/2 orbit-1">
              <div className="bg-card/80 backdrop-blur-sm border border-primary/30 rounded-lg p-6 min-w-[240px]">
                <div className="flex items-center space-x-3 mb-3">
                  <BarChart3 className="h-6 w-6 text-primary" />
                  <span className="text-white font-medium text-lg">Doctor Availability</span>
                </div>
                <p className="text-base text-white/70">Real-time tracking</p>
              </div>
            </div>

            {/* Top Left - Patient Scheduling */}
            <div className="absolute top-1/2 left-1/2 orbit-2">
              <div className="bg-card/80 backdrop-blur-sm border border-primary/30 rounded-lg p-6 min-w-[220px]">
                <div className="flex items-center space-x-3 mb-3">
                  <Target className="h-6 w-6 text-blue-400" />
                  <span className="text-white font-medium text-lg">Patient Scheduling</span>
                </div>
                <p className="text-base text-white/70">Smart appointments</p>
              </div>
            </div>

            {/* Top Right - Patient Records */}
            <div className="absolute top-1/2 left-1/2 orbit-3">
              <div className="bg-card/80 backdrop-blur-sm border border-primary/30 rounded-lg p-6 min-w-[220px]">
                <div className="flex items-center space-x-3 mb-3">
                  <Users className="h-6 w-6 text-green-400" />
                  <span className="text-white font-medium text-lg">Patient Records</span>
                </div>
                <p className="text-base text-white/70">Medical history</p>
              </div>
            </div>

            {/* Left - Appointment Flow */}
            <div className="absolute top-1/2 left-1/2 orbit-4">
              <div className="bg-card/80 backdrop-blur-sm border border-primary/30 rounded-lg p-6 min-w-[220px]">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-6 h-6 bg-purple-400 rounded"></div>
                  <span className="text-white font-medium text-lg">Appointment Flow</span>
                </div>
                <p className="text-base text-white/70">Patient journey</p>
              </div>
            </div>

            {/* Right - Patient Communication */}
            <div className="absolute top-1/2 left-1/2 orbit-5">
              <div className="bg-card/80 backdrop-blur-sm border border-primary/30 rounded-lg p-6 min-w-[220px]">
                <div className="flex items-center space-x-3 mb-3">
                  <MessageCircle className="h-6 w-6 text-orange-400" />
                  <span className="text-white font-medium text-lg">Patient Communication</span>
                </div>
                <p className="text-base text-white/70">Appointment reminders</p>
              </div>
            </div>

            {/* Bottom Left - Medical Workflows */}
            <div className="absolute top-1/2 left-1/2 orbit-6">
              <div className="bg-card/80 backdrop-blur-sm border border-primary/30 rounded-lg p-6 min-w-[220px]">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-6 h-6 bg-red-400 rounded"></div>
                  <span className="text-white font-medium text-lg">Medical Workflows</span>
                </div>
                <p className="text-base text-white/70">Automated processes</p>
              </div>
            </div>

            {/* Bottom Right - EMR Integration */}
            <div className="absolute top-1/2 left-1/2 orbit-7">
              <div className="bg-card/80 backdrop-blur-sm border border-primary/30 rounded-lg p-6 min-w-[220px]">
                <div className="flex items-center space-x-3 mb-3">
                  <LinkIcon className="h-6 w-6 text-cyan-400" />
                  <span className="text-white font-medium text-lg">EMR Integration</span>
                </div>
                <p className="text-base text-white/70">Connected systems</p>
              </div>
            </div>

            {/* Bottom Center - Practice Analytics */}
            <div className="absolute top-1/2 left-1/2 orbit-8">
              <div className="bg-card/80 backdrop-blur-sm border border-primary/30 rounded-lg p-6 min-w-[220px]">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-6 h-6 bg-indigo-400 rounded"></div>
                  <span className="text-white font-medium text-lg">Practice Analytics</span>
                </div>
                <p className="text-base text-white/70">Performance insights</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      

      {/* Multiple Workspaces Section */}
      <section
        className="py-24 lg:py-32 relative overflow-hidden"
        style={{
          backgroundColor: "black",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to right, black 0%, black 40%, transparent 70%)`,
          }}
        ></div>

        {/* Background Image - 3D Character with Laptop */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{
            backgroundImage: `url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/68c6c410024cf8ec47d6e3a7%281%29-ed04HyOp0NqvuXHyBLcw1x5Y1FpfVS.png')`,
            backgroundPosition: 'right center',
            backgroundSize: 'auto 80%',
            filter: 'blur(1px) brightness(0.8)',
          }}
        ></div>

        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="container mx-auto px-6 lg:px-8 relative z-10 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Text content */}
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-balance text-white">
                Multiple Healthcare Practices.
                <br />
                One AI Team.
              </h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-3">Up to 5 practice profiles</h3>
                  <p className="text-white/90 text-lg leading-relaxed">
                    Create up to 5 healthcare practice profiles, each customized to your specific medical specialties 
                    and powered by AI assistants ready to optimize patient care. Manage multiple clinics from one unified platform.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-primary mb-3">Share workspace with medical staff</h3>
                  <p className="text-white/90 text-lg leading-relaxed">
                    Collaborate with your medical team in real-time. Share your practice workspace to make doctor 
                    availability and patient insights accessible to everyone. Streamline communication and boost 
                    efficiency across all departments.
                  </p>
                </div>
              </div>

              <div className="mt-10">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-black font-semibold shadow-lg shadow-primary/25 text-lg px-8"
                >
                  Create Your Practice
                </Button>
              </div>
            </div>

            {/* Right side - 3D Character with Laptop Image */}
            <div className="hidden lg:block relative">
              <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-transparent to-transparent rounded-2xl"></div>
              <div className="relative z-10 h-[600px] flex items-center justify-center blur-edge">
                <div className="w-full h-full flex items-center justify-center relative blur-edge">
                  {/* Outer glow effect for better blending */}
                  <div 
                    className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/20 rounded-full blur-xl scale-110"
                    style={{
                      background: 'radial-gradient(circle, transparent 0%, transparent 40%, rgba(0,0,0,0.3) 80%, rgba(0,0,0,0.6) 100%)'
                    }}
                  ></div>
                  
                  <img
                    src="/images/E118UZ9Z(1).png"
                    alt="3D Character with Laptop - AI Healthcare Management"
                    className="relative z-10 w-[120%] h-[120%] object-contain opacity-85 hover:opacity-95 transition-all duration-500 blur-edge"
                    style={{
                      
                      filter: 'brightness(1.3) contrast(1.2) saturate(1.2) drop-shadow(0 0 20px rgba(0,0,0,0.5))',
                      mixBlendMode: 'soft-light',
                    }}
                  />
                  
                  {/* Additional edge blending overlay */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/30 rounded-2xl"
                    style={{
                      maskImage: 'radial-gradient(ellipse 80% 100% at 50% 50%, transparent 60%, black 100%)',
                      WebkitMaskImage: 'radial-gradient(ellipse 80% 100% at 50% 50%, transparent 60%, black 100%)'
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile CRM Experience */}
      <section
        className="py-20 relative overflow-hidden"
        style={{
          backgroundColor: "black",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to right, transparent 0%, transparent 50%, black 80%, black 100%)`,
          }}
        ></div>

        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Left side - 3D Character with Laptop Image */}
            <div className="hidden lg:block relative">
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent rounded-2xl"></div>
              <div className="relative z-10 h-[600px] flex items-center justify-center blur-edge">
                <div className="w-full h-full flex items-center justify-center relative blur-edge">
                  {/* Outer glow effect for better blending */}
                  <div 
                    className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/20 rounded-full blur-xl scale-110"
                    style={{
                      background: 'radial-gradient(circle, transparent 0%, transparent 40%, rgba(0,0,0,0.3) 80%, rgba(0,0,0,0.6) 100%)'
                    }}
                  ></div>
                  
                  <img
                    src="/images/Image2.png"
                    alt="3D Character with Laptop - Healthcare Monitoring"
                    className="relative z-10 w-[150%] h-[150%] object-contain opacity-85 hover:opacity-95 transition-all duration-500 blur-edge"
                    style={{
                      filter: 'brightness(1.3) contrast(1.2) saturate(1.2) drop-shadow(0 0 20px rgba(0,0,0,0.5)) blur(0.5px)',
                      mixBlendMode: 'soft-light',
                    }}
                  />
                  
                  {/* Additional edge blending overlay */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/30 rounded-2xl"
                    style={{
                      maskImage: 'radial-gradient(ellipse 80% 100% at 50% 50%, transparent 60%, black 100%)',
                      WebkitMaskImage: 'radial-gradient(ellipse 80% 100% at 50% 50%, transparent 60%, black 100%)'
                    }}
                  ></div>
                </div>
              </div>
            </div>

            <div className="text-left">
              <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-balance text-white shadow-none border-background border-0">
                A healthcare assistant who's always
                <br />
                monitoring your practice.
              </h2>

              <div className="space-y-6 mb-8">
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">Available 24/7.</h3>
                  <p className="text-white/80 text-lg">
                    The only healthcare assistants who never sleep. Always ready to track doctor availability, 
                    manage patient appointments, and optimize your practice—your patients' time is precious.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">Works across all devices.</h3>
                  <p className="text-white/80 text-lg">
                    Go mobile—access, communicate, and manage your practice on any device. Seamless synchronization
                    keeps your healthcare operations running from anywhere.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">Intelligent healthcare automation.</h3>
                  <p className="text-white/80 text-lg">
                    Smart workflows that learn your practice patterns, automate patient communications, and ensure 
                    no appointment falls through the cracks.
                  </p>
                </div>
              </div>

              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-black font-semibold shadow-lg shadow-primary/25"
              >
                Try Healthcare Platform Free
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section className="py-20 bg-gradient-to-b from-black to-card/10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-balance text-white">
              Powerful Healthcare Features That Drive Results
            </h2>
            <p className="text-xl text-white max-w-3xl mx-auto">
              Discover the comprehensive suite of AI-powered features designed to streamline your healthcare practice, 
              boost patient satisfaction, and optimize medical operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: "Intelligent Doctor Availability Tracking",
                description:
                  "AI automatically monitors and updates doctor schedules in real-time, ensuring patients know exactly when their doctor is available.",
                icon: <Target className="h-10 w-10 text-primary" />,
                color: "from-blue-900/20 to-purple-900/20",
              },
              {
                title: "Automated Patient Workflows",
                description:
                  "Create sophisticated automation sequences that manage appointments, send reminders, and optimize patient flow through your practice.",
                icon: <div className="text-4xl text-primary">⚡</div>,
                color: "from-green-900/20 to-blue-900/20",
              },
              {
                title: "Predictive Healthcare Analytics",
                description:
                  "Forecast patient flow patterns, identify scheduling bottlenecks, and discover optimization opportunities with advanced AI-driven insights.",
                icon: <BarChart3 className="h-10 w-10 text-primary" />,
                color: "from-purple-900/20 to-pink-900/20",
              },
              {
                title: "360° Patient View",
                description:
                  "Complete patient profiles with medical history, appointment patterns, preferences, and predictive healthcare needs.",
                icon: <Users className="h-10 w-10 text-primary" />,
                color: "from-orange-900/20 to-red-900/20",
              },
              {
                title: "Multi-Channel Patient Communication",
                description:
                  "Unified platform for email, SMS, phone, and portal communications with AI-powered appointment reminders and updates.",
                icon: <MessageCircle className="h-10 w-10 text-primary" />,
                color: "from-teal-900/20 to-blue-900/20",
              },
              {
                title: "EMR & Healthcare Integrations",
                description:
                  "Seamlessly connect with 100+ healthcare tools including EMR systems, billing software, lab systems, and medical devices.",
                icon: <LinkIcon className="h-10 w-10 text-primary" />,
                color: "from-indigo-900/20 to-purple-900/20",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="p-6 bg-gradient-to-br from-card/50 to-primary/5 border-primary/20 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group hover:scale-105"
              >
                <div className="mb-4 group-hover:scale-110 transition-transform duration-300 filter drop-shadow-lg group-hover:animate-pulse">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-primary">{feature.title}</h3>
                <p className="text-white leading-relaxed text-base">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Interactive Features Slider */}
      {/* <section className="py-20 bg-gradient-to-b from-card/10 to-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-balance text-white">Explore Features in 3D</h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Navigate through our key features with interactive 3D objects that bring each capability to life.
            </p>
          </div>

          <FeaturesSlider3D />
        </div>
      </section> */}

      {/* Enhanced CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-accent/5 to-black">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-balance text-white">
                Ready to Transform Your Healthcare Practice?
              </h2>
              <p className="text-xl text-white mb-8">
                Join over 5,000 healthcare providers that have revolutionized their patient care with our
                AI-powered platform. Start your free trial today and experience the future of healthcare management.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  size="lg"
                  className="text-lg px-8 bg-primary hover:bg-primary/90 text-black font-semibold shadow-lg shadow-primary/25"
                >
                  Start Free Trial
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 border-primary text-primary hover:bg-primary hover:text-black bg-transparent"
                >
                  See Healthcare Demo
                </Button>
              </div>

              <div className="grid grid-cols-2 gap-6 text-base">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-white">No credit card required</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-white">14-day free trial</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-white">Cancel anytime</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-white">HIPAA compliant support</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl"></div>
              {/* 3D Character with Balloons Image */}
              <div className="relative z-10 w-full h-[600px] max-w-lg mx-auto flex items-center justify-center">
                <div className="w-full h-full flex items-center justify-center relative blur-edge">
                  {/* Outer glow effect for better blending */}
                  <div 
                    className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-primary/20 rounded-full blur-xl scale-110"
                    style={{
                      background: 'radial-gradient(oval, transparent 0%, transparent 40%, rgba(255,215,0,0.2) 80%, rgba(255,215,0,0.4) 100%)'
                    }}
                  ></div>
                  
                  <img
                    src="/images/Image5.png"
                    alt="3D Character with Balloons - Healthcare Transformation"
                    className="relative z-10 w-[120%] h-[120%] object-contain opacity-90 hover:opacity-95 transition-all duration-500"
                    style={{
                      filter: 'brightness(1.2) contrast(1.1) saturate(1.1) drop-shadow(0 0 15px rgba(255,215,0,0.3))',
                      mixBlendMode: 'soft-light',
                      transform: 'translateX(-10%)',
                    }}
                  />
                  
                  {/* Edge blur mask for seamless blending */}
                  <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'url(/images/Image5.png)',
                      backgroundSize: '120% 120%',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat',
                      filter: 'blur(12px)',
                      maskImage: 'radial-gradient(ellipse 80% 85% at 50% 50%, transparent 65%, rgba(0,0,0,0.2) 75%, rgba(0,0,0,0.5) 85%, black 100%)',
                      WebkitMaskImage: 'radial-gradient(ellipse 80% 85% at 50% 50%, transparent 65%, rgba(0,0,0,0.2) 75%, rgba(0,0,0,0.5) 85%, black 100%)',
                      opacity: 0.7,
                      transform: 'translateX(-10%)',
                    }}
                  ></div>
                  
                  {/* Additional soft edge feathering */}
                  <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'url(/images/Image5.png)',
                      backgroundSize: '120% 120%',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat',
                      filter: 'blur(20px)',
                      maskImage: 'radial-gradient(ellipse 85% 90% at 50% 50%, transparent 75%, rgba(0,0,0,0.1) 85%, rgba(0,0,0,0.3) 95%, black 100%)',
                      WebkitMaskImage: 'radial-gradient(ellipse 85% 90% at 50% 50%, transparent 75%, rgba(0,0,0,0.1) 85%, rgba(0,0,0,0.3) 95%, black 100%)',
                      opacity: 0.4,
                      transform: 'translateX(-10%)',
                    }}
                  ></div>
                  
                  {/* Extra smooth feathering layer */}
                  <div 
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'url(/images/Image5.png)',
                      backgroundSize: '120% 120%',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat',
                      filter: 'blur(30px)',
                      maskImage: 'radial-gradient(ellipse 90% 95% at 50% 50%, transparent 85%, rgba(0,0,0,0.05) 92%, rgba(0,0,0,0.2) 98%, black 100%)',
                      WebkitMaskImage: 'radial-gradient(ellipse 90% 95% at 50% 50%, transparent 85%, rgba(0,0,0,0.05) 92%, rgba(0,0,0,0.2) 98%, black 100%)',
                      opacity: 0.2,
                      transform: 'translateX(-10%)',
                    }}
                  ></div>
                  
                  {/* Additional edge blending overlay */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-primary/20 rounded-2xl"
                    style={{
                      maskImage: 'radial-gradient(ellipse 80% 100% at 50% 50%, transparent 60%, black 100%)',
                      WebkitMaskImage: 'radial-gradient(ellipse 80% 100% at 50% 50%, transparent 60%, black 100%)'
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
