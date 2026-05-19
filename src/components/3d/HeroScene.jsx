import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Stars, MeshDistortMaterial, Float } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing'
import * as THREE from 'three'

function TorusKnot() {
  const meshRef = useRef()
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.12
      meshRef.current.rotation.y += delta * 0.18
    }
  })
  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={meshRef} scale={1.3}>
        <torusKnotGeometry args={[1, 0.32, 200, 32, 2, 3]} />
        <MeshDistortMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.6}
          metalness={0.9}
          roughness={0.05}
          distort={0.25}
          speed={2}
          transparent
          opacity={0.9}
          wireframe={false}
        />
      </mesh>
    </Float>
  )
}

function OrbitingSphere({ radius, speed, color, size = 0.18, phase = 0 }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed + phase
    if (ref.current) {
      ref.current.position.x = Math.cos(t) * radius
      ref.current.position.z = Math.sin(t) * radius
      ref.current.position.y = Math.sin(t * 0.7) * 0.4
    }
  })
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} />
    </mesh>
  )
}

function ParticleCloud({ count = 800 }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 4 + Math.random() * 5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [count])

  const ref = useRef()
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.03
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute args={[positions, 3]} attach="attributes-position" />
      </bufferGeometry>
      <pointsMaterial size={0.018} color="#7c3aed" transparent opacity={0.7} sizeAttenuation />
    </points>
  )
}

function RingHalo() {
  const ref = useRef()
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.08
      ref.current.rotation.z += delta * 0.05
    }
  })
  return (
    <mesh ref={ref}>
      <torusGeometry args={[2.2, 0.008, 2, 200]} />
      <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={2} />
    </mesh>
  )
}

export default function HeroScene() {
  return (
    <>
      <color attach="background" args={['#030712']} />
      <Stars radius={60} depth={50} count={3000} factor={3} saturation={0} fade speed={0.8} />

      <ambientLight intensity={0.15} />
      <pointLight position={[5, 5, 5]}   intensity={3}   color="#00d4ff" />
      <pointLight position={[-5, -5, -3]} intensity={2}   color="#7c3aed" />
      <pointLight position={[0, 0, 4]}   intensity={0.8} color="#ffffff" />

      <TorusKnot />
      <RingHalo />
      <OrbitingSphere radius={2.8} speed={0.6}  color="#00d4ff" size={0.10} phase={0} />
      <OrbitingSphere radius={2.8} speed={0.6}  color="#7c3aed" size={0.14} phase={Math.PI} />
      <OrbitingSphere radius={3.5} speed={0.35} color="#00d4ff" size={0.07} phase={Math.PI * 0.5} />
      <OrbitingSphere radius={3.5} speed={0.35} color="#7c3aed" size={0.09} phase={Math.PI * 1.5} />
      <ParticleCloud count={900} />

      <EffectComposer>
        <Bloom
          intensity={1.6}
          luminanceThreshold={0.3}
          luminanceSmoothing={0.9}
          mipmapBlur
        />
        <ChromaticAberration offset={[0.0005, 0.0005]} />
      </EffectComposer>
    </>
  )
}
