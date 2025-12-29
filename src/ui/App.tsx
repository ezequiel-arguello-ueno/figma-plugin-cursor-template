import { useEffect } from 'react'
import type { PluginMessage, UIMessage } from '../shared/messages.ts'

function App() {
  useEffect(() => {
    // Listen for messages from the plugin (main thread)
    const handleMessage = (
      event: MessageEvent<{ pluginMessage: UIMessage }>,
    ) => {
      const msg = event.data.pluginMessage
      if (!msg) return

      switch (msg.type) {
        case 'plugin-ready':
          // Plugin is ready
          break
        // Handle other message types here
        default:
          break
      }
    }

    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [])

  // Helper function to send messages to the plugin (main thread)
  // This is included as a convenience - you'll use it when you add buttons or forms
  // Example: postToPlugin({ type: 'your-message-type', data: ... })
  const postToPlugin = (message: PluginMessage) => {
    parent.postMessage({ pluginMessage: message }, '*')
  }

  return (
    <div className="flex flex-col gap-4">
      <header className="border-b border-(--figma-color-border) pb-3">
        <h1 className="text-sm font-semibold text-(--figma-color-text)">
          Figma Plugin Template
        </h1>
        <p className="text-(--figma-color-text-secondary) mt-1">
          Start building your plugin here
        </p>
      </header>
    </div>
  )
}

export default App
