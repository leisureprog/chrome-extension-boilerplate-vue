console.log('[content] injected on:', location.href)

chrome.runtime
  .sendMessage({ type: 'PING' })
  .then(res => {
    console.log('[content] background reply:', res)
  })
  .catch(() => {})

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type === 'GET_PAGE_TITLE') {
    sendResponse({ title: document.title, url: location.href })
    return false
  }
  return false
})

export {}
