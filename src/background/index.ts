console.log('[background] service worker started')

chrome.runtime.onInstalled.addListener(details => {
  console.log('[background] onInstalled:', details.reason)
  if (details.reason === 'install') {
    chrome.storage.local.set({ installedAt: Date.now() })
  }
})

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  console.log('[background] message:', msg, 'from:', sender.id)

  switch (msg?.type) {
    case 'PING':
      sendResponse({ reply: 'pong from background' })
      return false

    case 'GET_STORAGE':
      chrome.storage.local.get(msg.key, data => sendResponse(data))
      return true

    case 'SET_STORAGE':
      chrome.storage.local.set(msg.payload, () => sendResponse({ ok: true }))
      return true

    default:
      sendResponse({ error: 'unknown message type' })
      return false
  }
})

chrome.action.onClicked.addListener(tab => {
  console.log('[background] action clicked, tab:', tab.id)
})

export {}
