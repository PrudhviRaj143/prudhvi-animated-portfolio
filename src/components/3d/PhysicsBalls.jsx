import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text, MeshDistortMaterial } from '@react-three/drei'
import { RigidBody, Physics } from '@react-three/rapier'
import * as THREE from 'three'

const SKILL_COLORS = ['#00d4ff', '#7c3aed', '#a855f7', '#06b6d4', '#8b5cf6', '#3b82f6']

function SkillBall({ skill, position, color }) {
  const rb = useRef()
  const rnd = useMemo(() => ({
    x: (Math.random() - 0.5) * 2,
    y: (Math.random() - 0.5) * 2,
    z: (Math.random() - 0.5) * 2,
  }), [])

  return (
    <RigidBody ref={rb} position={position} restitution={0.45} friction={0.6} linearDamping={0.4} angularDamping={0.6}>
      <mesh>
        <sphereGeometry args={[0.55, 24, 24]} />
        <MeshDistortMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          metalness={0.6}
          roughness={0.2}
          distort={0.15}
          speed={1.5}
          transparent
          opacity={0.85}
        />
      </mesh>
      <Text
        position={[0, 0, 0.56]}
        fontSize={0.11}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={0.9}
        textAlign="center"
      >
        {skill}
      </Text>
    </RigidBody>
  )
}

function Walls() {
  return (
    <>
      {/* Floor */}
      <RigidBody type="fixed" restitution={0.5}>
        <mesh position={[0, -4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[20, 20]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>
      </RigidBody>
      {/* Side walls */}
      {[[-8, 0, 0], [8, 0, 0], [0, 0, -5], [0, 0, 5]].map((pos, i) => (
        <RigidBody key={i} type="fixed">
          <mesh position={pos}>
            <boxGeometry args={[0.1, 20, 20]} />
            <meshBasicMaterial transparent opacity={0} />
          </mesh>
        </RigidBody>
      ))}
    </>
  )
}

export default function PhysicsBalls({ skills }) {
  return (
    <Physics gravity={[0, -4, 0]}>
      <Walls />
      {skills.map((skill, i) => {
        const col = i % 4
        const row = Math.floor(i / 4)
        return (
          <SkillBall
            key={skill}
            skill={skill}
            position={[
              (col - 1.5) * 2.2 + (Math.random() - 0.5) * 0.6,
              6 + row * 2.5 + Math.random() * 1.5,
              (Math.random() - 0.5) * 2,
            ]}
            color={SKILL_COLORS[i % SKILL_COLORS.length]}
          />
        )
      })}
    </Physics>
  )
}
