const EMAIL_ADDRESS = "2fixus@gmail.com";
const API_KEY = "e22b7dba-375d-4cb1-aec0-f2a16d67e87d";

async function getAuthToken() {
  const response = await fetch("https://id.copyleaks.com/v3/account/login/api", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: EMAIL_ADDRESS,
      key: API_KEY,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to get auth token from Copyleaks");
  }

  const data = await response.json();
  return data.access_token;
}

async function analyzeText(text, token) {
  const response = await fetch("https://api.copyleaks.com/v2/writer-detector/check", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`,
    },
    body: JSON.stringify({
      text: text,
      sandbox: true, // Use sandbox mode for testing
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to analyze text with Copyleaks");
  }

  const data = await response.json();
  return data;
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'processText') {
    (async () => {
      try {
        const token = await getAuthToken();
        const results = await analyzeText(request.text, token);
        const confidence = Math.floor(results.summary.ai * 100);

        // Update badge
        chrome.action.setBadgeText({ text: `${confidence}%` });
        let badgeColor = '#00FF00'; // Green
        if (confidence > 75) {
          badgeColor = '#FF0000'; // Red
        } else if (confidence > 50) {
          badgeColor = '#FFFF00'; // Yellow
        }
        chrome.action.setBadgeBackgroundColor({ color: badgeColor });

        chrome.runtime.sendMessage({ action: 'results', confidence });
      } catch (error) {
        console.error("Error analyzing text:", error);
        chrome.action.setBadgeText({ text: 'Err' });
        chrome.action.setBadgeBackgroundColor({ color: '#FF0000' });
      }
    })();
    return true; // Indicates that the response is sent asynchronously
  }
});
