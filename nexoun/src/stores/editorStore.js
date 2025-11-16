import { create } from 'zustand'
import { subscribeWithSelector } from 'zustand/middleware'

const useEditorStore = create(
  subscribeWithSelector((set, get) => ({
    // App state
    isInitialized: false,
    currentTheme: 'dark',
    
    // UI state
    activePanel: 'explorer', // 'explorer', 'search', 'source-control'
    terminalVisible: false,
    aiChatVisible: true,
    sidebarVisible: true,
    
    // File management
    openFiles: [],
    activeFileId: null,
    fileExplorer: {
      rootPath: null,
      files: [],
      expandedFolders: new Set(),
      selectedFiles: new Set()
    },
    
    // Editor state
    editorSettings: {
      fontSize: 14,
      tabSize: 2,
      wordWrap: true,
      minimap: true,
      lineNumbers: true,
      theme: 'vs-dark'
    },
    
    // AI Chat state
    aiChat: {
      messages: [],
      isTyping: false,
      currentConversation: null,
      suggestions: []
    },
    
    // Terminal state
    terminal: {
      commands: [],
      history: [],
      currentPath: '/workspace',
      isProcessing: false
    },
    
    // Search state
    searchQuery: '',
    searchResults: [],
    
    // Actions
    initEditor: () => {
      set({ isInitialized: true })
      
      // Load saved settings
      const savedSettings = localStorage.getItem('nexoun-settings')
      if (savedSettings) {
        set({ editorSettings: { ...get().editorSettings, ...JSON.parse(savedSettings) } })
      }
      
      // Load recent files
      const recentFiles = localStorage.getItem('nexoun-recent-files')
      if (recentFiles) {
        set({ openFiles: JSON.parse(recentFiles) })
      }
    },
    
    // UI Actions
    togglePanel: (panel) => set((state) => ({ 
      activePanel: state.activePanel === panel ? null : panel 
    })),
    
    toggleTerminal: () => set((state) => ({ terminalVisible: !state.terminalVisible })),
    
    toggleAIChat: () => set((state) => ({ aiChatVisible: !state.aiChatVisible })),
    
    toggleSidebar: () => set((state) => ({ sidebarVisible: !state.sidebarVisible })),
    
    setTheme: (theme) => set({ currentTheme: theme }),
    
    // File Actions
    openFile: (file) => {
      const { openFiles } = get()
      const existingFile = openFiles.find(f => f.id === file.id)
      
      if (!existingFile) {
        const newFiles = [...openFiles, file]
        set({ 
          openFiles: newFiles,
          activeFileId: file.id
        })
        localStorage.setItem('nexoun-recent-files', JSON.stringify(newFiles))
      } else {
        set({ activeFileId: file.id })
      }
    },
    
    closeFile: (fileId) => {
      const { openFiles, activeFileId } = get()
      const newFiles = openFiles.filter(f => f.id !== fileId)
      
      set({ 
        openFiles: newFiles,
        activeFileId: newFiles.length > 0 ? newFiles[newFiles.length - 1].id : null
      })
      
      localStorage.setItem('nexoun-recent-files', JSON.stringify(newFiles))
    },
    
    setActiveFile: (fileId) => set({ activeFileId: fileId }),
    
    updateFile: (fileId, updates) => {
      set((state) => ({
        openFiles: state.openFiles.map(file => 
          file.id === fileId ? { ...file, ...updates } : file
        )
      }))
    },
    
    // File Explorer Actions
    setFileExplorer: (data) => set({ fileExplorer: { ...get().fileExplorer, ...data } }),
    
    toggleFolder: (folderPath) => {
      set((state) => {
        const newExpanded = new Set(state.fileExplorer.expandedFolders)
        if (newExpanded.has(folderPath)) {
          newExpanded.delete(folderPath)
        } else {
          newExpanded.add(folderPath)
        }
        return {
          fileExplorer: {
            ...state.fileExplorer,
            expandedFolders: newExpanded
          }
        }
      })
    },
    
    selectFile: (filePath) => {
      set((state) => {
        const newSelected = new Set(state.fileExplorer.selectedFiles)
        if (newSelected.has(filePath)) {
          newSelected.delete(filePath)
        } else {
          newSelected.add(filePath)
        }
        return {
          fileExplorer: {
            ...state.fileExplorer,
            selectedFiles: newSelected
          }
        }
      })
    },
    
    // AI Chat Actions
    addAIMessage: (message) => {
      set((state) => ({
        aiChat: {
          ...state.aiChat,
          messages: [...state.aiChat.messages, message]
        }
      }))
    },
    
    setAITyping: (isTyping) => set((state) => ({
      aiChat: { ...state.aiChat, isTyping }
    })),
    
    clearAIChat: () => set((state) => ({
      aiChat: {
        ...state.aiChat,
        messages: [],
        currentConversation: null,
        suggestions: []
      }
    })),
    
    // Terminal Actions
    addTerminalCommand: (command) => {
      set((state) => ({
        terminal: {
          ...state.terminal,
          commands: [...state.terminal.commands, command],
          history: [...state.terminal.history, command]
        }
      }))
    },
    
    setTerminalPath: (path) => set((state) => ({
      terminal: { ...state.terminal, currentPath: path }
    })),
    
    setTerminalProcessing: (isProcessing) => set((state) => ({
      terminal: { ...state.terminal, isProcessing }
    })),
    
    // Search Actions
    setSearchQuery: (query) => set({ searchQuery: query }),
    
    setSearchResults: (results) => set({ searchResults: results }),
    
    // Settings Actions
    updateEditorSettings: (settings) => {
      const newSettings = { ...get().editorSettings, ...settings }
      set({ editorSettings: newSettings })
      localStorage.setItem('nexoun-settings', JSON.stringify(newSettings))
    },
    
    resetSettings: () => {
      const defaultSettings = {
        fontSize: 14,
        tabSize: 2,
        wordWrap: true,
        minimap: true,
        lineNumbers: true,
        theme: 'vs-dark'
      }
      set({ editorSettings: defaultSettings })
      localStorage.setItem('nexoun-settings', JSON.stringify(defaultSettings))
    }
  }))
)

export { useEditorStore }