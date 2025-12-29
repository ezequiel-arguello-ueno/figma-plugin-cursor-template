/**
 * Messages sent from UI thread to Main thread (plugin sandbox)
 *
 * Replace the base type below with your own message types:
 *
 * export type PluginMessage =
 *   | { type: 'do-something'; data: string }
 *   | { type: 'another-action'; value: number }
 */
export type PluginMessage = { type: string }

/**
 * Messages sent from Main thread to UI thread
 */
export type UIMessage = { type: 'plugin-ready' }
// Add your message types here
// Example: | { type: 'data-received'; result: string }
