import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

export default function GiftBox3D({ opened }) {
  const lidRef = useRef()
  const boxRef = useRef()

  useFrame((state) => {
    if (!boxRef.current) return
    if (!opened) {
      boxRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
    if (lidRef.current && opened) {
      lidRef.current.rotation.x = THREE.MathUtils.lerp(
        lidRef.current.rotation.x,
        -Math.PI * 0.7,
        0.05
      )
      lidRef.current.position.y = THREE.MathUtils.lerp(
        lidRef.current.position.y,
        1.5,
        0.05
      )
    }
  })

  const boxColor = '#B76E79'
  const ribbonColor = '#FFB6C1'
  const lidColor = '#800020'

  return (
    <group ref={boxRef}>
      {/* Box body */}
      <RoundedBox args={[2, 1.5, 2]} radius={0.1} position={[0, -0.25, 0]}>
        <meshStandardMaterial color={boxColor} roughness={0.3} metalness={0.2} />
      </RoundedBox>

      {/* Ribbon vertical */}
      <mesh position={[0, -0.25, 0]}>
        <boxGeometry args={[0.15, 1.6, 2.1]} />
        <meshStandardMaterial color={ribbonColor} roughness={0.2} metalness={0.3} />
      </mesh>

      {/* Ribbon horizontal */}
      <mesh position={[0, -0.25, 0]}>
        <boxGeometry args={[2.1, 1.6, 0.15]} />
        <meshStandardMaterial color={ribbonColor} roughness={0.2} metalness={0.3} />
      </mesh>

      {/* Lid */}
      <group ref={lidRef} position={[0, 0.8, -1]}>
        <RoundedBox args={[2.1, 0.4, 2.1]} radius={0.08} position={[0, 0, 1]}>
          <meshStandardMaterial color={lidColor} roughness={0.3} metalness={0.2} />
        </RoundedBox>

        {/* Bow */}
        <group position={[0, 0.3, 1]}>
          {/* Left loop */}
          <mesh position={[-0.3, 0, 0]} rotation={[0, 0, Math.PI / 4]}>
            <torusGeometry args={[0.25, 0.06, 8, 16, Math.PI]} />
            <meshStandardMaterial color={ribbonColor} roughness={0.2} metalness={0.3} />
          </mesh>
          {/* Right loop */}
          <mesh position={[0.3, 0, 0]} rotation={[0, 0, -Math.PI / 4]}>
            <torusGeometry args={[0.25, 0.06, 8, 16, Math.PI]} />
            <meshStandardMaterial color={ribbonColor} roughness={0.2} metalness={0.3} />
          </mesh>
          {/* Center knot */}
          <mesh>
            <sphereGeometry args={[0.1, 8, 8]} />
            <meshStandardMaterial color={ribbonColor} roughness={0.2} metalness={0.3} />
          </mesh>
        </group>
      </group>
    </group>
  )
}
