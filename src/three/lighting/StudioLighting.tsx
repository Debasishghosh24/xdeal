import { Environment, Lightformer } from '@react-three/drei'

export function StudioLighting() {
  return (
    <>
      <ambientLight intensity={0.22} color="#e5dcff" />
      <directionalLight position={[5, 8, 5]} intensity={2.2} color="#ffffff" />
      <directionalLight position={[-6, -3, 2]} intensity={0.9} color="#b98cff" />
      <pointLight position={[-4.5, 2.5, 3.5]} intensity={14} distance={15} color="#B98CFF" />
      <pointLight position={[4.5, -1.5, 3.5]} intensity={12} distance={15} color="#A8F5DA" />

      <Environment resolution={512} frames={1}>
        <color attach="background" args={['#020204']} />
        <Lightformer
          form="rect"
          intensity={5.5}
          color="#ffffff"
          position={[0, 7, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[14, 1.8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={4.2}
          color="#e4d6ff"
          position={[-7, 2, 3]}
          rotation={[0, Math.PI / 2.6, 0]}
          scale={[10, 1.4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.8}
          color="#c7f9e8"
          position={[7, -1, 2.5]}
          rotation={[0, -Math.PI / 2.6, 0]}
          scale={[10, 1.2, 1]}
        />
        <Lightformer
          form="ring"
          intensity={2.4}
          color="#ffffff"
          position={[0, 1, -6]}
          scale={[9, 9, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.05}
          color="#050507"
          position={[0, -6, 2]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[16, 16, 1]}
        />
      </Environment>
    </>
  )
}
