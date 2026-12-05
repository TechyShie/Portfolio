import { Canvas, useFrame } from '@react-three/fiber'
import { useRef } from 'react'

function Cube() {
  const ref = useRef()

  // useFrame runs on every frame, about 60 times a second
  useFrame((state, delta) => {
    // state.pointer is the cursor position, from -1 to 1 on each axis
    const targetY = state.pointer.x * 1.5
    const targetX = -state.pointer.y * 1.0
    // move a fraction of the way toward the target each frame (smooth follow)
    ref.current.rotation.y += (targetY - ref.current.rotation.y) * 4 * delta
    ref.current.rotation.x += (targetX - ref.current.rotation.x) * 4 * delta
  })

  return (
    <mesh ref={ref}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color="#4f8cff" />
    </mesh>
  )
}

export default function App() {
  return (
    <div style={{ height: '100vh', background: '#eef4ff' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 40 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[3, 4, 5]} intensity={1.5} />
        <Cube />
      </Canvas>
    </div>
  )
}