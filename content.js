chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyze') {
    const text = document.body.innerText;
    chrome.runtime.sendMessage({ action: 'processText', text });
  }
});