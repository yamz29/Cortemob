import { Canvas } from '@react-three/fiber'
import Toolbar from './Toolbar'
import CabinetScene3D from './Cabinet3D'
import CabinetScene2D from './Cabinet2D'
import { useStore } from './store'

function App() {
  const { viewMode } = useStore()
  
  return (
    <div style={styles.app}>
      <Toolbar />
      
      <div style={styles.main}>
        {viewMode === '3d' ? (
          <Canvas
            camera={{ position: [5, 5, 10], fov: 50 }}
            shadows
            style={styles.canvas}
          >
            <CabinetScene3D />
          </Canvas>
        ) : (
          <div style={styles.canvas2d}>
            <CabinetScene2D />
          </div>
        )}
      </div>
      
      {/* Overlay de instrucciones */}
      <div style={styles.instructions}>
        <p>🖱️ Click en un módulo para seleccionar</p>
        <p>🔄 Arrastra para rotar (3D) / Mover vista (2D)</p>
        <p>🔍 Rueda del mouse para zoom</p>
      </div>
    </div>
  )
}

const styles = {
  app: {
    display: 'flex',
    width: '100vw',
    height: '100vh',
    overflow: 'hidden'
  },
  main: {
    flex: 1,
    position: 'relative'
  },
  canvas: {
    width: '100%',
    height: '100%'
  },
  canvas2d: {
    width: '100%',
    height: '100%'
  },
  instructions: {
    position: 'absolute',
    bottom: '20px',
    right: '20px',
    background: 'rgba(0, 0, 0, 0.7)',
    padding: '15px',
    borderRadius: '8px',
    fontSize: '12px',
    color: '#aaa',
    pointerEvents: 'none'
  }
}

export default App
