import { Stage, Layer, Rect, Text, Group } from 'react-konva'

function CabinetModule2D({ module, isSelected, onSelect }) {
  const width = module.width * 2 // Escala para 2D (2px por cm)
  const height = module.height * 2
  const depth = module.depth * 2
  
  const x = module.position.x * 2 + 100
  const y = -module.position.z * 2 + 300 // Invertir Z para vista superior
  
  const handleClick = () => {
    onSelect(module.id)
  }
  
  return (
    <Group onClick={handleClick} onTap={handleClick}>
      {/* Cuerpo del gabinete */}
      <Rect
        x={x}
        y={y}
        width={width}
        height={depth}
        fill={module.color}
        stroke={isSelected ? '#ff6600' : '#333'}
        strokeWidth={isSelected ? 3 : 1}
        cornerRadius={2}
      />
      
      {/* Puertas (vista superior) */}
      {module.doors > 0 && (
        <>
          {Array.from({ length: module.doors }).map((_, i) => {
            const doorWidth = width / module.doors
            return (
              <Rect
                key={`door-${i}`}
                x={x + doorWidth * i}
                y={y}
                width={doorWidth - 2}
                height={5}
                fill="#654321"
                opacity={0.8}
              />
            )
          })}
        </>
      )}
      
      {/* Cajones (indicador) */}
      {module.drawers > 0 && (
        <Rect
          x={x + 5}
          y={y + depth - 15}
          width={width - 10}
          height={10}
          fill="#553311"
          opacity={0.7}
        />
      )}
      
      {/* Dimensiones */}
      <Text
        x={x + width / 2}
        y={y + depth / 2}
        text={`${module.width}x${module.depth}`}
        fontSize={12}
        fill="white"
        align="center"
        verticalAlign="middle"
        offsetX={width / 2}
        offsetY={6}
      />
      
      {/* Etiqueta de tipo */}
      <Text
        x={x + width / 2}
        y={y - 15}
        text={module.type}
        fontSize={10}
        fill="#aaa"
        align="center"
        offsetX={width / 2}
      />
    </Group>
  )
}

export default function CabinetScene2D() {
  const { modules, selectedModuleId, selectModule } = useStore()
  const width = window.innerWidth - 300
  const height = window.innerHeight
  
  return (
    <Stage width={width} height={height}>
      <Layer>
        {/* Fondo grid */}
        <Rect
          x={0}
          y={0}
          width={width}
          height={height}
          fill="#1a1a2e"
        />
        
        {/* Líneas de grid */}
        {Array.from({ length: Math.ceil(width / 40) }).map((_, i) => (
          <Rect
            key={`vgrid-${i}`}
            x={i * 40}
            y={0}
            width={1}
            height={height}
            fill="#2a2a3e"
          />
        ))}
        {Array.from({ length: Math.ceil(height / 40) }).map((_, i) => (
          <Rect
            key={`hgrid-${i}`}
            x={0}
            y={i * 40}
            width={width}
            height={1}
            fill="#2a2a3e"
          />
        ))}
        
        {/* Módulos */}
        {modules.map((module) => (
          <CabinetModule2D
            key={module.id}
            module={module}
            isSelected={module.id === selectedModuleId}
            onSelect={selectModule}
          />
        ))}
        
        {/* Leyenda */}
        <Text
          x={20}
          y={20}
          text="VISTA 2D (Planta)"
          fontSize={16}
          fill="#fff"
        />
        <Text
          x={20}
          y={40}
          text="Escala: 2px = 1cm"
          fontSize={12}
          fill="#888"
        />
      </Layer>
    </Stage>
  )
}
