import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Box, Text, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function CabinetModule({ module, isSelected, onSelect }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  
  // Convertir cm a unidades Three.js (1 unidad = 10cm)
  const width = module.width / 10
  const height = module.height / 10
  const depth = module.depth / 10
  
  const position = [
    module.position.x / 10 + width / 2,
    module.position.y / 10 + height / 2,
    module.position.z / 10 + depth / 2
  ]
  
  useFrame((state) => {
    if (meshRef.current && isSelected) {
      meshRef.current.material.emissiveIntensity = 0.3 + Math.sin(state.clock.elapsedTime * 3) * 0.1
    }
  })
  
  const handleClick = (e) => {
    e.stopPropagation()
    onSelect(module.id)
  }
  
  return (
    <group>
      <Box
        ref={meshRef}
        args={[width, height, depth]}
        position={position}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial
          color={module.color}
          emissive={isSelected ? '#ff6600' : hovered ? '#444444' : '#000000'}
          emissiveIntensity={isSelected ? 0.3 : hovered ? 0.2 : 0}
          roughness={0.7}
          metalness={0.1}
        />
      </Box>
      
      {/* Puertas */}
      {module.doors > 0 && (
        <>
          {Array.from({ length: module.doors }).map((_, i) => {
            const doorWidth = width / module.doors
            return (
              <Box
                key={`door-${i}`}
                args={[doorWidth - 0.05, height - 0.1, 0.05]}
                position={[
                  position[0] - width / 2 + doorWidth / 2 + doorWidth * i,
                  position[1],
                  position[2] + depth / 2 + 0.03
                ]}
              >
                <meshStandardMaterial color="#654321" roughness={0.8} />
              </Box>
            )
          })}
        </>
      )}
      
      {/* Cajones */}
      {module.drawers > 0 && (
        <>
          {Array.from({ length: module.drawers }).map((_, i) => {
            const drawerHeight = height / module.drawers
            return (
              <Box
                key={`drawer-${i}`}
                args={[width - 0.1, drawerHeight - 0.05, 0.05]}
                position={[
                  position[0],
                  position[1] - height / 2 + drawerHeight / 2 + drawerHeight * i,
                  position[2] + depth / 2 + 0.03
                ]}
              >
                <meshStandardMaterial color="#553311" roughness={0.8} />
              </Box>
            )
          })}
        </>
      )}
      
      {/* Etiqueta con dimensiones */}
      <Text
        position={[position[0], position[1] + height / 2 + 0.3, position[2]]}
        fontSize={0.15}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {module.width}x{module.height}x{module.depth} cm
      </Text>
    </group>
  )
}

export default function CabinetScene3D() {
  const { modules, selectedModuleId, selectModule } = useStore()
  
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      <pointLight position={[-10, -10, -5]} intensity={0.3} />
      
      {modules.map((module) => (
        <CabinetModule
          key={module.id}
          module={module}
          isSelected={module.id === selectedModuleId}
          onSelect={selectModule}
        />
      ))}
      
      {/* Grid de suelo */}
      <gridHelper args={[50, 50, '#444444', '#222222']} position={[0, -0.01, 0]} />
      
      {/* Controles de cámara */}
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={5}
        maxDistance={50}
      />
    </>
  )
}
