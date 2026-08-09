import { create } from 'zustand'

export const useStore = create((set, get) => ({
  // Módulos (gabinetes) en el diseño
  modules: [],
  
  // Módulo seleccionado actualmente
  selectedModuleId: null,
  
  // Vista actual: '3d' o '2d'
  viewMode: '3d',
  
  // Tipo de gabinete: 'kitchen', 'closet', 'bathroom'
  cabinetType: 'kitchen',
  
  // Dimensiones por defecto (en cm)
  defaultWidth: 60,
  defaultHeight: 90,
  defaultDepth: 60,
  
  // Agregar un nuevo módulo
  addModule: (module) => {
    const newModule = {
      id: crypto.randomUUID(),
      type: module.type || 'base',
      width: module.width || get().defaultWidth,
      height: module.height || get().defaultHeight,
      depth: module.depth || get().defaultDepth,
      position: module.position || { x: 0, y: 0, z: 0 },
      rotation: module.rotation || { x: 0, y: 0, z: 0 },
      color: module.color || '#8B4513',
      material: module.material || 'wood',
      doors: module.doors || 2,
      drawers: module.drawers || 0,
      ...module
    }
    set((state) => ({
      modules: [...state.modules, newModule],
      selectedModuleId: newModule.id
    }))
  },
  
  // Actualizar un módulo existente
  updateModule: (id, updates) => {
    set((state) => ({
      modules: state.modules.map((m) =>
        m.id === id ? { ...m, ...updates } : m
      )
    }))
  },
  
  // Eliminar un módulo
  removeModule: (id) => {
    set((state) => ({
      modules: state.modules.filter((m) => m.id !== id),
      selectedModuleId: state.selectedModuleId === id ? null : state.selectedModuleId
    }))
  },
  
  // Seleccionar un módulo
  selectModule: (id) => {
    set({ selectedModuleId: id })
  },
  
  // Cambiar modo de vista
  setViewMode: (mode) => {
    set({ viewMode: mode })
  },
  
  // Cambiar tipo de gabinete
  setCabinetType: (type) => {
    set({ cabinetType: type })
  },
  
  // Limpiar todos los módulos
  clearAll: () => {
    set({
      modules: [],
      selectedModuleId: null
    })
  },
  
  // Exportar diseño
  exportDesign: () => {
    return JSON.stringify(get().modules, null, 2)
  },
  
  // Importar diseño
  importDesign: (json) => {
    try {
      const modules = JSON.parse(json)
      set({ modules })
    } catch (e) {
      console.error('Error al importar diseño:', e)
    }
  }
}))
