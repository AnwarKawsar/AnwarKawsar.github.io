import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type { Group, Vector3Tuple } from 'three'

const corners: Vector3Tuple[] = [
  [-1, -1, -1], [-1, -1, 1], [-1, 1, -1], [-1, 1, 1],
  [1, -1, -1], [1, -1, 1], [1, 1, -1], [1, 1, 1],
]

const edges: [Vector3Tuple, Vector3Tuple][] = corners.flatMap((start, index) =>
  corners.slice(index + 1)
    .filter((end) => start.reduce((distance, point, axis) => distance + Math.abs(point - end[axis]), 0) === 2)
    .map((end) => [start, end]),
)

const halideSites: Vector3Tuple[] = [
  [0, -1, 0], [0, 1, 0], [-1, 0, 0], [1, 0, 0], [0, 0, -1], [0, 0, 1],
]

function Struts() {
  return edges.map(([start, end], index) => {
    const midpoint = start.map((point, axis) => (point + end[axis]) / 2) as Vector3Tuple
    const rotation: Vector3Tuple = start[0] !== end[0] ? [0, 0, Math.PI / 2]
      : start[1] !== end[1] ? [0, 0, 0]
        : [Math.PI / 2, 0, 0]
    return (
      <mesh key={index} position={midpoint} rotation={rotation}>
        <cylinderGeometry args={[0.012, 0.012, 2, 8]} />
        <meshStandardMaterial color="#59636e" metalness={0.75} roughness={0.34} />
      </mesh>
    )
  })
}

function Cell({ animate, bromideRatio }: { animate: boolean; bromideRatio: number }) {
  const group = useRef<Group>(null)
  useFrame((_, delta) => {
    if (animate && group.current) {
      group.current.rotation.y += delta * 0.12
      group.current.rotation.x = Math.sin(group.current.rotation.y * 0.65) * 0.08
    }
  })
  const bromideCount = Math.round(bromideRatio * 2)

  return (
    <group ref={group} scale={1.04} rotation={[0.16, -0.55, 0]}>
      <Struts />
      {corners.map((position, index) => (
        <mesh key={`b-${index}`} position={position} castShadow>
          <sphereGeometry args={[0.14, 24, 24]} />
          <meshStandardMaterial color="#a9b5c3" metalness={0.48} roughness={0.26} />
        </mesh>
      ))}
      {halideSites.map((position, index) => (
        <mesh key={`x-${index}`} position={position}>
          <sphereGeometry args={[0.12, 24, 24]} />
          <meshStandardMaterial
            color={index < bromideCount ? '#00e5ff' : '#f59e0b'}
            emissive={index < bromideCount ? '#00343a' : '#3a2100'}
            roughness={0.3}
          />
        </mesh>
      ))}
      <mesh position={[0, 0, 0]} castShadow>
        <sphereGeometry args={[0.23, 48, 48]} />
        <meshPhysicalMaterial color="#dce8f0" metalness={0.25} roughness={0.16} clearcoat={0.8} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.245, 48, 48]} />
        <meshBasicMaterial color="#b4dce2" transparent opacity={0.08} wireframe />
      </mesh>
    </group>
  )
}

export default function UnitCell({ animate = true, bromideRatio = 0 }: { animate?: boolean; bromideRatio?: number }) {
  return (
    <Canvas
      camera={{ position: [3.65, 2.8, 4.25], fov: 34 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      aria-label="Interactive three-dimensional ABX3 perovskite unit cell"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 5, 3]} intensity={3.1} />
      <pointLight position={[-3, 0, 2]} color="#00e5ff" intensity={1.5} />
      <pointLight position={[1, -3, -2]} color="#f59e0b" intensity={1.1} />
      <Cell animate={animate} bromideRatio={bromideRatio} />
      <OrbitControls
        enablePan={false}
        enableRotate={animate}
        enableZoom
        minDistance={3.2}
        maxDistance={8}
        dampingFactor={0.08}
        enableDamping
        makeDefault
      />
    </Canvas>
  )
}
