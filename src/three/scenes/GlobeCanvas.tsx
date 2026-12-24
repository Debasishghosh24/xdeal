import { ContactShadows } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { StudioLighting } from '../lighting/StudioLighting'
import {
  LIQUID_CHROME_PROPS,
  OBSIDIAN_GLASS_PROPS,
  OPTICAL_DISPERSION_GLASS_PROPS,
} from '../materials/pbrMaterials'

function HolographicGlobe({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null)

  const particles = useMemo(() => {
    const count = 900
    const positions = new Float32Array(count * 3)
    const radius = 1.54
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.cos(phi)
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta)
    }
    return positions
  }, [])

  useFrame((state, delta) => {
    if (!reducedMotion && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.14
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.12,
        0.04
      )
    }
  })

  return (
    <group>
      <group ref={groupRef}>
        <mesh>
          <sphereGeometry args={[1.46, 48, 48]} />
          <meshPhysicalMaterial {...OPTICAL_DISPERSION_GLASS_PROPS} />
        </mesh>
        <mesh>
          <sphereGeometry args={[1.05, 32, 32]} />
          <meshPhysicalMaterial {...OBSIDIAN_GLASS_PROPS} />
        </mesh>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[particles, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={0.032}
            color="#D8C4FF"
            transparent
            opacity={0.85}
            sizeAttenuation
          />
        </points>
        <mesh rotation={[Math.PI / 2.6, 0.3, 0]}>
          <torusGeometry args={[2.02, 0.022, 24, 128]} />
          <meshPhysicalMaterial {...LIQUID_CHROME_PROPS} />
        </mesh>
        <mesh rotation={[-Math.PI / 3.2, -0.4, 0]}>
          <torusGeometry args={[2.24, 0.016, 24, 128]} />
          <meshPhysicalMaterial {...LIQUID_CHROME_PROPS} />
        </mesh>
      </group>
      <ContactShadows
        position={[0, -2.05, 0]}
        opacity={0.45}
        scale={6}
        blur={2.4}
        far={3}
        color="#000000"
      />
    </group>
  )
}

export function GlobeCanvas() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div className="h-[340px] w-full sm:h-[400px]">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5.4], fov: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <Suspense fallback={null}>
          <StudioLighting />
          <HolographicGlobe reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  )
}
