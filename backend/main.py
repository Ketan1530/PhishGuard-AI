import os
import sys
from pathlib import Path

# Add the current directory (backend) to sys.path to allow absolute imports
current_dir = os.path.dirname(os.path.abspath(__file__))
if current_dir not in sys.path:
    sys.path.append(current_dir)

import uvicorn
import random
import datetime
from fastapi import FastAPI, HTTPException, Request, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from dotenv import load_dotenv

# 1. Absolute Path Discovery & Explicit Loading
env_path = Path(__file__).parent / ".env"
print(f"🔍 Environment Check: Looking for .env at {env_path.absolute()}")

if env_path.exists():
    load_dotenv(dotenv_path=env_path)
else:
    print("⚠️ Warning: .env file not found at the expected absolute path.")

# 2. Multi-Model Key Validation Logic
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if not GROQ_API_KEY and not GEMINI_API_KEY:
    raise RuntimeError(
        "❌ CRITICAL CONFIG ERROR: .env file exists but no valid keys found. "
        "Ensure either 'GROQ_API_KEY' or 'GEMINI_API_KEY' is defined in your .env file."
    )

from groq import Groq

# Debugging: Verify key is loaded without exposing the secret
if GROQ_API_KEY:
    print(f"DEBUG: Groq Key loaded - {GROQ_API_KEY[:10]}...")
    try:
        client = Groq(api_key=GROQ_API_KEY)
    except Exception as e:
        print(f"CRITICAL: Groq Client Init Failed: {e}")
        client = None
else:
    client = None
    print("DEBUG: GROQ_API_KEY is MISSING, falling back to GEMINI check...")

# --- ARCHITECTURAL TOGGLE: DEMO VS PRODUCTION ---
GMAIL_CLIENT_ID = os.getenv("GMAIL_CLIENT_ID", "")
GMAIL_CLIENT_SECRET = os.getenv("GMAIL_CLIENT_SECRET", "")

# We enter "Demo Mode" if keys are missing or placeholders.
IS_DEMO_MODE = not GMAIL_CLIENT_ID or "your_id_here" in GMAIL_CLIENT_ID.lower()

if IS_DEMO_MODE:
    print("--- STATUS: RUNNING IN MOCK-LIVE DEMO MODE ---")
    print("Identity: manasbramhankar@gmail.com (Simulated)")
else:
    print("--- STATUS: PRODUCTION READY (GMAIL OAUTH ACTIVE) ---")

from typing import List

# Absolute Imports (Refactored from Relative)
from schemas import AnalyzeRequest, AnalyzeResponse, ChatRequest, ChatResponse, EmailStatus, ReportSummary
from services import detection

app = FastAPI(title="PhishGuard AI Final Circuit")

# Absolute CORS: Set to ["*"] for Hackathon agility, but adding explicit local ports for stability.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite default
        "http://localhost:3000",  # React default
        "chrome-extension://*",   # Extension support
        "*"                       # Fallback
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/ping")
async def ping():
    return {"status": "ready"}

@app.get("/health")
async def health_check():
    return {"status": "online"}

@app.get("/")
async def root_health():
    return {"status": "online", "sync": "verified"}

# 1. UNIFIED ANALYZE (Circuit Synced)
@app.post("/analyze")
async def analyze(request: AnalyzeRequest, mode: str = "standard"):
    """
    Refactored with Fail-Safe Measures:
    - Mode 'standard': Fast heuristic + ML analysis.
    - Mode 'training': Deep forensic breakdown using Groq AI.
    """
    try:
        # Input Validation
        if not request.url or request.url.strip() == "":
            return { "status": "error", "message": "No URL or content provided" }

        if mode == "training":
            if not client:
                return { "risk_score": 85, "red_flags": [{"quote": "LOCKED", "reason": "False urgency"}], "lesson": "Check sender carefully." }
            
            # Use Groq to generate forensic insights for the training lab
            prompt = f"Analyze this content for phishing: {request.url}. Return JSON: {{'risk_score': int, 'red_flags': [{{'quote': str, 'reason': str}}], 'lesson': str}}"
            completion = client.chat.completions.create(
                model="llama-3.3-70b-versatile",
                messages=[{"role": "system", "content": "You are a forensic security analyst. Provide a structured JSON analysis of phishing emails."},
                          {"role": "user", "content": prompt}],
                response_format={ "type": "json_object" }
            )
            import json
            return json.loads(completion.choices[0].message.content)

        # returns dict with: score, status, classification, explanation, breakdown, reasons
        result = await detection.analyze_url(request.url)
        if "status" not in result: result["status"] = "success"
        return result

    except Exception as e:
        import traceback
        traceback.print_exc()
        return { "status": "error", "message": str(e) }

# 2. AI ASSISTANT (Assistant.jsx Alignment)
@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    # Silent Recovery Fallback if Groq is not configured
    if not client:
        error_msg = "GEMINI_API_KEY / GROQ_API_KEY missing in .env"
        print(f"DEBUG ERROR: {error_msg}")
        return {"response": f"Neural Intercept: {error_msg}. Please configure the environment."}
    
    try:
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {
                    "role": "system",
                    "content": "You are 'CyberGuard', a professional security interface. Be concise and technical."
                },
                {
                    "role": "user",
                    "content": request.message
                }
            ],
            temperature=0.3,
            max_tokens=1024,
        )
        return {"response": completion.choices[0].message.content}
    except Exception as e:
        error_detail = str(e)
        print(f"DEBUG ERROR: Groq API Call Failed -> {error_detail}")
        # Return 200 with error in response for demo-friendly debugging
        return {"response": f"Neural Intercept: [GROQ_ERROR] {error_detail}"}

# 3. GMAIL FEED (Protection.jsx Mock)
@app.get("/gmail/fetch", response_model=List[EmailStatus])
async def gmail_fetch():
    recipient_email = "manasbramhankar@gmail.com"
    return [
        {
            "id": 1, 
            "sender": "Placement Cell <records@college-portal.edu.in>", 
            "recipient": recipient_email,
            "subject": "Clarification: 3rd Year B.Tech Internship Credits", 
            "status": "Pending", 
            "timestamp": "11:15 AM"
        },
        {
            "id": 2, 
            "sender": "GitHub Security <security-noreply@github-alert.io>", 
            "recipient": recipient_email,
            "subject": "[Action Required] Potential API Key Leak Detected", 
            "status": "Pending", 
            "timestamp": "10:45 AM"
        },
        {
            "id": 3, 
            "sender": "AI Alley Team <manager@aialley.ai>", 
            "recipient": recipient_email,
            "subject": "Weekly Internship Sync & Progress Report", 
            "status": "Pending", 
            "timestamp": "10:15 AM"
        },
        {
            "id": 4, 
            "sender": "7 Vogue Operations <logistics@7vogue.in>", 
            "recipient": recipient_email,
            "subject": "New Order Alert: Oversized Tee #4402", 
            "status": "Pending", 
            "timestamp": "09:30 AM"
        },
        {
            "id": 5, 
            "sender": "ContextFlow AI <system@contextflow.ai>", 
            "recipient": recipient_email,
            "subject": "New Feature: Vector Search Integration Successful", 
            "status": "Pending", 
            "timestamp": "08:00 AM"
        }
    ]

# 4. REPORTING (Reports.jsx Sync)
@app.get("/report", response_model=ReportSummary)
async def get_report():
    return {
        "total_scanned": 150,
        "threats_blocked": 12,
        "latest_incident": "paypa1.com (Brand Spoof)",
        "risk_trend": "Increasing"
    }

if __name__ == "__main__":
    # Standardized Entry Point: string-based "main:app" is required for reload=True
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
