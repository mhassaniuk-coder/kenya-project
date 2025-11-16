import React, { useState, useEffect } from 'react'
import Split from 'react-split'
import { motion, AnimatePresence } from 'framer-motion'
import { useEditorStore } from './stores/editorStore'
import Header from './components/Header'
import FileExplorer from './components/FileExplorer'
import Editor from './components/Editor'
import AITab from './components/AITab'
import Terminal from './components/Terminal'
import WelcomeScreen from './components/WelcomeScreen'
import StatusBar from './components/StatusBar'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [showWelcome, setShowWelcome] = useState(false)
  const { 
    activePanel, 
    openFiles, 
    terminalVisible,
    aiChatVisible,
    currentTheme,
    initEditor
  } = useEditorStore()

  useEffect(() => {
    // Simulate initial loading
    const timer = setTimeout(() => {
      setIsLoading(false)
      // Show welcome screen on first load
      const hasOpenedBefore = localStorage.getItem('nexoun-opened-before')
      if (!hasOpenedBefore) {
        setShowWelcome(true)
        localStorage.setItem('nexoun-opened-before', 'true')
      }
    }, 2000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    // Initialize editor when app loads
    initEditor()
  }, [initEditor])

  if (isLoading) {
    return <LoadingScreen />
  }

  if (showWelcome) {
    return (
      <WelcomeScreen 
        onClose={() => setShowWelcome(false)}
        onOpenProject={() => {
          setShowWelcome(false)
          // Trigger file open dialog
          document.getElementById('file-input')?.click()
        }}
      />
    )
  }

  return (
    <div className={`h-screen flex flex-col ${currentTheme === 'dark' ? 'dark' : ''}`}>
      <Header />
      
      <div className="flex-1 flex overflow-hidden">
        <AnimatePresence>
          {activePanel === 'explorer' && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 300, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="border-r border-gray-700"
            >
              <FileExplorer />
            </motion.div>
          )}
        </AnimatePresence>

        <Split 
          className="flex-1 flex flex-col"
          sizes={[70, 30]}
          minSize={[300, 200]}
          expandToMin={true}
          gutterSize={2}
          gutterAlign="center"
          snapOffset={30}
          dragInterval={1}
          direction="vertical"
        >
          {/* Main Editor Area */}
          <div className="flex-1 flex flex-col">
            <div className="flex-1 relative">
              <Editor />
            </div>
            
            {terminalVisible && (
              <div className="h-48 border-t border-gray-700">
                <Terminal />
              </div>
            )}
          </div>

          {/* AI Chat Panel */}
          <AnimatePresence>
            {aiChatVisible && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 350, opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="border-t border-gray-700"
              >
                <AITab />
              </motion.div>
            )}
          </AnimatePresence>
        </Split>
      </div>

      <StatusBar />
    </div>
  )
}

export default App