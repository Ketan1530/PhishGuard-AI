const API_BASE_URL = "http://localhost:8000";

/**
 * PhishGuard API Bridge
 * Ensures 100% alignment with FastAPI backend schemas.
 */
const fetchWithTimeout = async (url, options = {}) => {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      }
    });
    if (!response.ok) throw new Error(`HTTP Error: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error("Connectivity Failure:", error.message);
    throw error;
  }
};

export const analyzeUrl = async (url, mode = "standard") => {
  // Matches Backend AnalyzeRequest { "url": "string" }
  return await fetchWithTimeout(`${API_BASE_URL}/analyze?mode=${mode}`, {
    method: 'POST',
    body: JSON.stringify({ url })
  });
};

export const chatWithAI = async (message) => {
  // Matches Backend ChatRequest { "message": "string" }
  const data = await fetchWithTimeout(`${API_BASE_URL}/chat`, {
    method: 'POST',
    body: JSON.stringify({ message })
  });
  
  // CRITICAL MAPPING: Backend sends { "response": "..." }, 
  // Assistant.jsx expects { "bot_response": "..." }
  return { bot_response: data.response };
};

export const fetchGmail = async () => {
  return await fetchWithTimeout(`${API_BASE_URL}/gmail/fetch`);
};

export const getReport = async () => {
  return await fetchWithTimeout(`${API_BASE_URL}/report`);
};
