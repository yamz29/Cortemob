import { useStore } from './store.js'

const moduleTypes = [
  { id: 'base', name: 'Base', defaultWidth: 60, defaultHeight: 90, defaultDepth: 60 },
  { id: 'wall', name: 'Aéreo', defaultWidth: 60, defaultHeight: 70, defaultDepth: 35 },
  { id: 'tall', name: 'Alto', defaultWidth: 60, defaultHeight: 220, defaultDepth: 60 },
  { id: 'corner', name: 'Esquina', defaultWidth: 90, defaultHeight: 90, defaultDepth: 90 },
  { id: 'sink', name: 'Lavaplatos', defaultWidth: 80, defaultHeight: 90, defaultDepth: 60 },
  { id: 'oven', name: 'Horno', defaultWidth: 60, defaultHeight: 90, defaultDepth: 60 },
]

const colors = [
  '#8B4513', '#654321', '#553311', '#D2691E',
  '#FFFFFF', '#F5F5F5', '#333333', '#2C3E50',
  '#8E44AD', '#27AE60', '#E74C3C'
]

export default function Toolbar() {
  const { 
    addModule, 
    viewMode, 
    setViewMode, 
    selectedModuleId, 
    modules,
    updateModule,
    removeModule,
    clearAll,
    exportDesign,
    importDesign
  } = useStore()
  
  const selectedModule = modules.find(m => m.id === selectedModuleId)
  
  const handleAddModule = (typeConfig) => {
    const lastModule = modules[modules.length - 1]
    const offsetX = lastModule ? lastModule.position.x + lastModule.width + 5 : 0
    
    addModule({
      type: typeConfig.id,
      width: typeConfig.defaultWidth,
      height: typeConfig.defaultHeight,
      depth: typeConfig.defaultDepth,
      position: { x: offsetX, y: 0, z: 0 }
    })
  }
  
  const handleExport = () => {
    const json = exportDesign()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'design-gabinete.json'
    a.click()
    URL.revokeObjectURL(url)
  }
  
  const handleImport = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        importDesign(event.target.result)
      }
      reader.readAsText(file)
    }
  }
  
  return (
    <div style={styles.toolbar}>
      <h2 style={styles.title}>🔨 Gabinetes</h2>
      
      {/* Tipos de módulos */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Agregar Módulo</h3>
        <div style={styles.buttonGrid}>
          {moduleTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => handleAddModule(type)}
              style={styles.moduleButton}
              title={`${type.name} (${type.defaultWidth}x${type.defaultHeight}x${type.defaultDepth} cm)`}
            >
              {type.name}
            </button>
          ))}
        </div>
      </div>
      
      {/* Propiedades del módulo seleccionado */}
      {selectedModule && (
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Propiedades</h3>
          
          <div style={styles.propertyRow}>
            <label style={styles.label}>Ancho (cm):</label>
            <input
              type="number"
              value={selectedModule.width}
              onChange={(e) => updateModule(selectedModuleId, { width: parseInt(e.target.value) || 0 })}
              style={styles.input}
              min="10"
              max="200"
            />
          </div>
          
          <div style={styles.propertyRow}>
            <label style={styles.label}>Alto (cm):</label>
            <input
              type="number"
              value={selectedModule.height}
              onChange={(e) => updateModule(selectedModuleId, { height: parseInt(e.target.value) || 0 })}
              style={styles.input}
              min="10"
              max="300"
            />
          </div>
          
          <div style={styles.propertyRow}>
            <label style={styles.label}>Profundidad (cm):</label>
            <input
              type="number"
              value={selectedModule.depth}
              onChange={(e) => updateModule(selectedModuleId, { depth: parseInt(e.target.value) || 0 })}
              style={styles.input}
              min="10"
              max="120"
            />
          </div>
          
          <div style={styles.propertyRow}>
            <label style={styles.label}>Puertas:</label>
            <input
              type="number"
              value={selectedModule.doors}
              onChange={(e) => updateModule(selectedModuleId, { doors: parseInt(e.target.value) || 0 })}
              style={styles.input}
              min="0"
              max="4"
            />
          </div>
          
          <div style={styles.propertyRow}>
            <label style={styles.label}>Cajones:</label>
            <input
              type="number"
              value={selectedModule.drawers}
              onChange={(e) => updateModule(selectedModuleId, { drawers: parseInt(e.target.value) || 0 })}
              style={styles.input}
              min="0"
              max="6"
            />
          </div>
          
          <div style={styles.propertyRow}>
            <label style={styles.label}>Color:</label>
            <div style={styles.colorPicker}>
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => updateModule(selectedModuleId, { color })}
                  style={{
                    ...styles.colorButton,
                    backgroundColor: color,
                    border: selectedModule.color === color ? '2px solid #fff' : '1px solid #555'
                  }}
                />
              ))}
            </div>
          </div>
          
          <div style={styles.propertyRow}>
            <label style={styles.label}>Posición X:</label>
            <input
              type="number"
              value={selectedModule.position.x}
              onChange={(e) => updateModule(selectedModuleId, { 
                position: { ...selectedModule.position, x: parseInt(e.target.value) || 0 }
              })}
              style={styles.input}
            />
          </div>
          
          <div style={styles.propertyRow}>
            <label style={styles.label}>Posición Z:</label>
            <input
              type="number"
              value={selectedModule.position.z}
              onChange={(e) => updateModule(selectedModuleId, { 
                position: { ...selectedModule.position, z: parseInt(e.target.value) || 0 }
              })}
              style={styles.input}
            />
          </div>
          
          <button
            onClick={() => removeModule(selectedModuleId)}
            style={styles.deleteButton}
          >
            🗑️ Eliminar
          </button>
        </div>
      )}
      
      {/* Controles de vista */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Vista</h3>
        <div style={styles.viewButtons}>
          <button
            onClick={() => setViewMode('3d')}
            style={{
              ...styles.viewButton,
              backgroundColor: viewMode === '3d' ? '#3498db' : '#2c3e50'
            }}
          >
            🎯 3D
          </button>
          <button
            onClick={() => setViewMode('2d')}
            style={{
              ...styles.viewButton,
              backgroundColor: viewMode === '2d' ? '#3498db' : '#2c3e50'
            }}
          >
            📐 2D
          </button>
        </div>
      </div>
      
      {/* Acciones globales */}
      <div style={styles.section}>
        <h3 style={styles.sectionTitle}>Archivo</h3>
        <button onClick={handleExport} style={styles.actionButton}>
          💾 Exportar Diseño
        </button>
        <label style={styles.actionButton}>
          📂 Importar Diseño
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            style={{ display: 'none' }}
          />
        </label>
        <button onClick={clearAll} style={styles.clearButton}>
          🧹 Limpiar Todo
        </button>
      </div>
      
      {/* Estadísticas */}
      <div style={styles.stats}>
        <p>Módulos: {modules.length}</p>
        {modules.length > 0 && (
          <>
            <p>Ancho total: {modules.reduce((sum, m) => sum + m.width, 0)} cm</p>
            <p>Volumen: {modules.reduce((sum, m) => sum + (m.width * m.height * m.depth), 0)} cm³</p>
          </>
        )}
      </div>
    </div>
  )
}

const styles = {
  toolbar: {
    width: '300px',
    height: '100vh',
    background: '#16213e',
    padding: '20px',
    overflowY: 'auto',
    borderRight: '1px solid #333',
    boxSizing: 'border-box'
  },
  title: {
    fontSize: '20px',
    marginBottom: '20px',
    color: '#fff',
    borderBottom: '2px solid #3498db',
    paddingBottom: '10px'
  },
  section: {
    marginBottom: '25px'
  },
  sectionTitle: {
    fontSize: '14px',
    color: '#3498db',
    marginBottom: '10px',
    textTransform: 'uppercase'
  },
  buttonGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '8px'
  },
  moduleButton: {
    padding: '10px 5px',
    background: '#2c3e50',
    border: '1px solid #34495e',
    color: '#fff',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    transition: 'all 0.2s'
  },
  propertyRow: {
    marginBottom: '10px'
  },
  label: {
    display: 'block',
    fontSize: '12px',
    color: '#aaa',
    marginBottom: '5px'
  },
  input: {
    width: '100%',
    padding: '8px',
    background: '#1a1a2e',
    border: '1px solid #333',
    color: '#fff',
    borderRadius: '4px',
    boxSizing: 'border-box'
  },
  colorPicker: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px'
  },
  colorButton: {
    width: '25px',
    height: '25px',
    borderRadius: '4px',
    cursor: 'pointer',
    border: '1px solid #555'
  },
  deleteButton: {
    width: '100%',
    padding: '10px',
    background: '#e74c3c',
    border: 'none',
    color: '#fff',
    borderRadius: '4px',
    cursor: 'pointer',
    marginTop: '10px'
  },
  viewButtons: {
    display: 'flex',
    gap: '10px'
  },
  viewButton: {
    flex: 1,
    padding: '10px',
    border: 'none',
    color: '#fff',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px'
  },
  actionButton: {
    display: 'block',
    width: '100%',
    padding: '10px',
    marginBottom: '8px',
    background: '#27ae60',
    border: 'none',
    color: '#fff',
    borderRadius: '4px',
    cursor: 'pointer',
    textAlign: 'center'
  },
  clearButton: {
    display: 'block',
    width: '100%',
    padding: '10px',
    background: '#e74c3c',
    border: 'none',
    color: '#fff',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  stats: {
    marginTop: '20px',
    padding: '15px',
    background: '#1a1a2e',
    borderRadius: '4px',
    fontSize: '12px',
    color: '#aaa'
  }
}
