import type { PluginMessage, UIMessage } from '../shared/messages.ts'

// Show the plugin UI
figma.showUI(__html__, { width: 320, height: 480 })

// Send initial ready message
const readyMessage: UIMessage = { type: 'plugin-ready' }
figma.ui.postMessage(readyMessage)

// Handle messages from UI
figma.ui.onmessage = (msg: PluginMessage) => {
  switch (msg.type) {
    // Add your message handlers here
    // Example:
    // case 'do-something':
    //   // Handle the message
    //   break
    default:
      break
  }
}
