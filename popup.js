document.getElementById('analyze').addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { action: 'analyze' });
  });
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'results') {
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = `This page is likely ${request.confidence}% AI-generated.`;
  }
});