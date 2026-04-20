const API_BASE_URL = "http://localhost:8000";

async function checkConnection() {
  console.log("Attempting to connect to: " + API_BASE_URL);
  const errorMsg = document.getElementById('error-message');
  
  try {
    const response = await fetch(`${API_BASE_URL}/ping`, { 
      method: 'GET', 
      mode: 'cors', // Explicitly enable CORS mode
      headers: { "Content-Type": "application/json" }
    });
    
    if (response.ok) {
      const data = await response.json();
      if (data.status === "ready") {
        console.log(`%cPHISHGUARD: Connection Verified`, "color: green; font-weight: bold;");
        errorMsg.style.display = 'block';
        errorMsg.style.background = '#e6f4ea';
        errorMsg.style.color = '#137333';
        errorMsg.textContent = "SERVER ONLINE";
        return true;
      }
    }
  } catch (err) {
    console.group(`PHISHGUARD SECURITY ALERT: ${API_BASE_URL}`);
    if (err.name === 'TypeError') {
      console.error("CORS or Network Error Detected!");
      console.warn("HINT: Ensure the Backend is running and 'allow_origins' is set to ['*'] in main.py.");
      console.warn("HINT: Verify 'host_permissions' includes 'http://localhost:8000/*' in manifest.json.");
    } else {
      console.error("Connection Failed:", err.message);
    }
    console.groupEnd();
  }

  errorMsg.style.display = 'block';
  errorMsg.style.background = '#fce8e6';
  errorMsg.style.color = '#d93025';
  errorMsg.textContent = "SERVER OFFLINE: Ensure backend is running on Port 8000.";
  return false;
}

document.addEventListener('DOMContentLoaded', async () => {
  const urlDisplay = document.getElementById('url-display');
  const checkBtn = document.getElementById('check-btn');
  const statusEl = document.getElementById('status');
  const scoreEl = document.getElementById('score');
  const reasonsList = document.getElementById('reasons-list');
  const loadingState = document.getElementById('loading-state');
  const resultSection = document.getElementById('result-section');
  const errorMsg = document.getElementById('error-message');
  const verdictContainer = document.getElementById('verdict-container');

  let currentUrl = "";
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    currentUrl = tab.url;
    urlDisplay.textContent = currentUrl;
  } catch (e) { 
    urlDisplay.textContent = "Error: Tab inaccessible."; 
  }

  // Initial connection check
  await checkConnection();

  checkBtn.addEventListener('click', async () => {
    loadingState.style.display = 'block';
    resultSection.style.display = 'none';
    
    // Re-verify connection before request
    const isOnline = await checkConnection();
    if (!isOnline) {
      loadingState.style.display = 'none';
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: currentUrl })
      });

      if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);

      const data = await response.json();
      
      // Update UI
      statusEl.textContent = data.status;
      scoreEl.textContent = data.score;
      verdictContainer.className = `verdict-box status-${data.status}`;
      
      reasonsList.innerHTML = '';
      data.reasons.forEach(r => {
        const li = document.createElement('li');
        li.textContent = r;
        reasonsList.appendChild(li);
      });

      loadingState.style.display = 'none';
      resultSection.style.display = 'block';
      errorMsg.style.display = 'none';
    } catch (err) {
      loadingState.style.display = 'none';
      errorMsg.style.display = 'block';
      errorMsg.style.background = '#fce8e6';
      errorMsg.style.color = '#d93025';
      errorMsg.textContent = "REQUEST FAILED: Check console for details.";
    }
  });
});
