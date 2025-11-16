import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Menu, 
  X, 
  FolderOpen, 
  Search, 
  GitBranch, 
  Terminal, 
  MessageSquare, 
  Settings, 
  Sun, 
  Moon,
  Save,
  Play,
  Square
} from 'lucide-react'
import { useEditorStore } from '../stores/editorStore'

const Header = () => {
  const [showMenu, setShowMenu] = useState(false)
  const {
    activePanel,
    terminalVisible,
    aiChatVisible,
    openFiles,
    activeFileId,
    currentTheme,
    togglePanel,
    toggleTerminal,
    toggleAIChat,
    toggleSidebar,
    setTheme,
    saveCurrentFile
  } = useEditorStore()

  const activeFile = openFiles.find(f => f.id === activeFileId)
  const hasUnsavedChanges = activeFile?.isDirty || false

  const menuItems = [
    { id: 'file', label: 'File', icon: FolderOpen },
    { id: 'edit', label: 'Edit', icon: null },
    { id: 'view', label: 'View', icon: null },
    { id: 'go', label: 'Go', icon: null },
    { id: 'run', label: 'Run', icon: Play },
    { id: 'terminal', label: 'Terminal', icon: Terminal },
    { id: 'help', label: 'Help', icon: null }
  ]

  const handleSave = () => {
    saveCurrentFile?.()
  }

  return (
    <header className="h-12 bg-cursor-dark-light border-b border-gray-700 flex items-center justify-between px-4 relative z-50">
      {/* Left Section */}
      <div className="flex items-center space-x-4">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-cursor-blue rounded flex items-center justify-center">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          <span className="text-white font-semibold text-lg">Nexoun</span>
        </div>

        {/* Menu Bar */}
        <nav className="hidden md:flex items-center space-x-1">
          {menuItems.map((item) => (
            <div key={item.id} className="relative">
              <button
                className="px-3 py-1 text-sm text-gray-300 hover:text-white hover:bg-cursor-gray-700 rounded transition-colors duration-150 flex items-center space-x-1"
                onMouseEnter={() => setShowMenu(item.id)}
                onMouseLeave={() => setShowMenu(false)}
              >
                {item.icon && <item.icon size={16} />}
                <span>{item.label}</span>
              </button>

              {/* Dropdown Menu */}
              {showMenu === item.id && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full left-0 mt-1 bg-cursor-gray-800 border border-gray-600 rounded-lg shadow-lg py-2 min-w-48 z-50"
                  onMouseEnter={() => setShowMenu(item.id)}
                  onMouseLeave={() => setShowMenu(false)}
                >
                  {getMenuItems(item.id).map((subItem, index) => (
                    <button
                      key={index}
                      className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-cursor-gray-700 flex items-center justify-between"
                    >
                      <span>{subItem.label}</span>
                      {subItem.shortcut && (
                        <span className="text-xs text-gray-500">{subItem.shortcut}</span>
                      )}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Center Section - Current File */}
      <div className="flex-1 flex items-center justify-center">
        {activeFile && (
          <div className="flex items-center space-x-2 text-sm text-gray-300">
            <span className="truncate max-w-xs">{activeFile.name}</span>
            {hasUnsavedChanges && (
              <div className="w-2 h-2 bg-orange-400 rounded-full" title="Unsaved changes" />
            )}
          </div>
        )}
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-2">
        {/* Quick Actions */}
        <div className="hidden sm:flex items-center space-x-1">
          {/* Save */}
          <button
            onClick={handleSave}
            className="p-2 text-gray-400 hover:text-white hover:bg-cursor-gray-700 rounded transition-colors duration-150"
            title="Save (Ctrl+S)"
          >
            <Save size={16} />
          </button>

          {/* Panel Toggles */}
          <button
            onClick={() => togglePanel('explorer')}
            className={`p-2 rounded transition-colors duration-150 ${
              activePanel === 'explorer' 
                ? 'text-cursor-blue bg-cursor-blue bg-opacity-20' 
                : 'text-gray-400 hover:text-white hover:bg-cursor-gray-700'
            }`}
            title="Toggle Explorer (Ctrl+B)"
          >
            <Menu size={16} />
          </button>

          <button
            onClick={toggleTerminal}
            className={`p-2 rounded transition-colors duration-150 ${
              terminalVisible 
                ? 'text-cursor-blue bg-cursor-blue bg-opacity-20' 
                : 'text-gray-400 hover:text-white hover:bg-cursor-gray-700'
            }`}
            title="Toggle Terminal (Ctrl+`)"
          >
            <Terminal size={16} />
          </button>

          <button
            onClick={toggleAIChat}
            className={`p-2 rounded transition-colors duration-150 ${
              aiChatVisible 
                ? 'text-cursor-blue bg-cursor-blue bg-opacity-20' 
                : 'text-gray-400 hover:text-white hover:bg-cursor-gray-700'
            }`}
            title="Toggle AI Chat"
          >
            <MessageSquare size={16} />
          </button>

          {/* Search */}
          <button
            className="p-2 text-gray-400 hover:text-white hover:bg-cursor-gray-700 rounded transition-colors duration-150"
            title="Search (Ctrl+F)"
          >
            <Search size={16} />
          </button>

          {/* Source Control */}
          <button
            className="p-2 text-gray-400 hover:text-white hover:bg-cursor-gray-700 rounded transition-colors duration-150"
            title="Source Control (Ctrl+Shift+G)"
          >
            <GitBranch size={16} />
          </button>
        </div>

        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(currentTheme === 'dark' ? 'light' : 'dark')}
          className="p-2 text-gray-400 hover:text-white hover:bg-cursor-gray-700 rounded transition-colors duration-150"
          title="Toggle Theme"
        >
          {currentTheme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Settings */}
        <button
          className="p-2 text-gray-400 hover:text-white hover:bg-cursor-gray-700 rounded transition-colors duration-150"
          title="Settings"
        >
          <Settings size={16} />
        </button>
      </div>

      {/* Mobile Menu Toggle */}
      <button
        className="md:hidden p-2 text-gray-400 hover:text-white hover:bg-cursor-gray-700 rounded transition-colors duration-150"
        onClick={() => setShowMenu(!showMenu)}
      >
        {showMenu ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile Menu Overlay */}
      {showMenu && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setShowMenu(false)}
        />
      )}
    </header>
  )
}

// Menu item definitions
function getMenuItems(menuId) {
  const menuMap = {
    file: [
      { label: 'New File', shortcut: 'Ctrl+N' },
      { label: 'Open File...', shortcut: 'Ctrl+O' },
      { label: 'Open Folder...', shortcut: 'Ctrl+K Ctrl+O' },
      { label: 'Save', shortcut: 'Ctrl+S' },
      { label: 'Save As...', shortcut: 'Ctrl+Shift+S' },
      { label: 'Close Editor', shortcut: 'Ctrl+W' },
      { label: 'Exit' }
    ],
    edit: [
      { label: 'Undo', shortcut: 'Ctrl+Z' },
      { label: 'Redo', shortcut: 'Ctrl+Y' },
      { label: 'Cut', shortcut: 'Ctrl+X' },
      { label: 'Copy', shortcut: 'Ctrl+C' },
      { label: 'Paste', shortcut: 'Ctrl+V' },
      { label: 'Find', shortcut: 'Ctrl+F' },
      { label: 'Replace', shortcut: 'Ctrl+H' }
    ],
    view: [
      { label: 'Command Palette...', shortcut: 'Ctrl+Shift+P' },
      { label: 'Toggle Panel', shortcut: 'Ctrl+B' },
      { label: 'Toggle Terminal', shortcut: 'Ctrl+`' },
      { label: 'Toggle AI Chat', shortcut: 'Ctrl+Shift+A' },
      { label: 'Zoom In', shortcut: 'Ctrl+Plus' },
      { label: 'Zoom Out', shortcut: 'Ctrl+Minus' },
      { label: 'Reset Zoom', shortcut: 'Ctrl+0' }
    ],
    go: [
      { label: 'Go to File...', shortcut: 'Ctrl+P' },
      { label: 'Go to Symbol in File', shortcut: 'Ctrl+Shift+O' },
      { label: 'Go to Symbol in Workspace', shortcut: 'Ctrl+T' },
      { label: 'Go to Line/Column...', shortcut: 'Ctrl+G' },
      { label: 'Go to Definition', shortcut: 'F12' },
      { label: 'Go to Declaration', shortcut: 'Ctrl+F12' }
    ],
    run: [
      { label: 'Start Debugging', shortcut: 'F5' },
      { label: 'Run Without Debugging', shortcut: 'Ctrl+F5' },
      { label: 'Stop Debugging', shortcut: 'Shift+F5' },
      { label: 'Restart Debugging', shortcut: 'Ctrl+Shift+F5' },
      { label: 'Step Over', shortcut: 'F10' },
      { label: 'Step Into', shortcut: 'F11' },
      { label: 'Step Out', shortcut: 'Shift+F11' }
    ],
    terminal: [
      { label: 'New Terminal', shortcut: 'Ctrl+Shift+`' },
      { label: 'Split Terminal', shortcut: 'Ctrl+Shift+5' },
      { label: 'Run Task...' },
      { label: 'Terminate Task...' },
      { label: 'Build Task' }
    ],
    help: [
      { label: 'Welcome' },
      { label: 'Interactive Playground' },
      { label: 'Documentation' },
      { label: 'Keyboard Shortcuts Reference' },
      { label: 'About' }
    ]
  }

  return menuMap[menuId] || []
}

export default Header