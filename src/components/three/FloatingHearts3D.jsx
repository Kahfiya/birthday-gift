import React, { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

// Heart shape geometry
function createHeartShape() {
  const shape = new THREE.Shape()
  shape.moveTo(0, 0.5)
  shape.bezierCurveTo(0, 0.8, 0.5, 0.8, 0.5, 0.5)
  shape.bezierCurveTo(0.5, 0.2, 0, 0, 0, -0.3)
  shape.bezierCurveTo(0, 0, -0.5, 0.2, -0.5, 0.5)
  shape.bezierCurveTo(-0.5, 0.8, 0, 0.8, 0, 0.5)
  return shape
}

function Heart({ position, scale, color, speed }) {
  const meshRef = useRef()

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * speed) * 0.3
    meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed * 0.7) * 0.3
  })

  const geometry = useMemo(() => {
    const shape = createHeartShape()
    const extrudeSettings = { depth: 0.15, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05 }
    return new THREE.ExtrudeGeometry(shape, extrudeSettings)
  }, [])

  return (
    <mesh ref={meshRef} position={position} scale={scale} geometry={geometry}>
      <meshStandardMaterial
        color={color}
        roughness={0.3}
        metalness={0.4}
        emissive={color}
        emissiveIntensity={0.2}
      />
    </mesh>
  )
}

export default function FloatingHearts3D() {
  const { mouse } = useThree()
  const groupRef = useRef()

  const hearts = useMemo(() => {
    const colors = ['#B76E79', '#FFB6C1', '#F7E7CE', '#800020', '#ff9eb5']
    return Array.from({ length: 15 }, (_, i) => ({
      id: i,
      position: [
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 4 - 2,
      ],
      scale: Math.random() * 0.3 + 0.1,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 0.5 + 0.3,
    }))
  }, [])

  useFrame(() => {
    if (!groupRef.current) return
    groupRef.current.rotation.x += (mouse.y * 0.3 - groupRef.current.rotation.x) * 0.05
    groupRef.current.rotation.y += (mouse.x * 0.3 - groupRef.current.rotation.y) * 0.05
  })

  return (
    <group ref={groupRef}>
      {hearts.map((h) => (
        <Heart key={h.id} {...h} />
      ))}
    </group>
  )
}
