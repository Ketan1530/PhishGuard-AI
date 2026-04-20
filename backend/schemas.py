from pydantic import BaseModel
from typing import List, Dict, Optional

class AnalyzeRequest(BaseModel):
    url: str

class AnalyzeResponse(BaseModel):
    risk_score: int
    status: str
    reasons: List[str]
    # Compatibility with Dashboard
    classification: Optional[str] = None
    breakdown: Optional[Dict[str, int]] = None

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    response: str

class EmailStatus(BaseModel):
    id: int
    sender: str
    recipient: str
    subject: str
    status: str # "Safe", "Phishing", "Suspicious"
    timestamp: str

class ReportSummary(BaseModel):
    total_scanned: int
    threats_blocked: int
    latest_incident: str
    risk_trend: str
