from services import (
    feature_extractor, 
    rule_engine, 
    brand_spoof, 
    model_inference
)
from utils import url_utils
import datetime
import os
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

WHITELIST = [
    "google.com", "microsoft.com", "apple.com", "amazon.com", 
    "facebook.com", "linkedin.com", "github.com", "twitter.com", 
    "netflix.com", "paypal.com", "youtube.com", "gmail.com"
]

async def analyze_url(url: str):
    normalized_url = url_utils.normalize_url(url)
    domain = url_utils.get_domain(normalized_url).lower().replace("www.", "")
    
    # 1. Whitelist Check
    if domain in WHITELIST:
        return {
            "url": url,
            "score": 0,
            "classification": "Legitimate",
            "explanation": "This domain is a verified legitimate entity on our whitelist.",
            "breakdown": { "ML Model": 0, "Heuristics": 0, "Brand Scan": 0 },
            "reasons": ["Verified legitimate domain (Whitelist)."],
            "status": "Safe"
        }
    
    # 2. Analysis pipeline
    features = feature_extractor.extract_features(normalized_url)
    triggered_rules, rule_score = rule_engine.run_rules(features)
    brand_res = brand_spoof.detect_brand_spoof(normalized_url)
    brand_score = brand_res['similarity_score'] if brand_res['spoof_detected'] else 0
    
    # 3. Smart ML Inference (Handles its own fallback)
    ml_score, _ = model_inference.predict_phishing(features)
    
    # 4. Final Risk Calculation
    final_score = int((0.45 * rule_score) + (0.40 * ml_score) + (0.15 * brand_score))
    final_score = min(100, max(0, final_score))
    
    # 5. Status Mapping
    status = "Safe"
    classification = "Legitimate"
    if final_score >= 80:
        status = "Phishing"
        classification = "Phishing Link Detected"
    elif final_score >= 50:
        status = "Suspicious"
        classification = "Suspicious Pattern Found"
        
    # 6. Build Reasons
    reasons = []
    if brand_res['spoof_detected']:
        reasons.append(brand_res['reason'])
    for rule in triggered_rules:
        reasons.append(rule['reason'])
    if ml_score > 70:
        reasons.append(f"AI Neural engine flagged this pattern with {ml_score}% confidence.")

    if not reasons:
        reasons = ["Structural analysis shows no immediate threats."]

    return {
        "url": url,
        "score": final_score,
        "classification": classification,
        "explanation": reasons[0] if reasons else "Analysis complete.",
        "breakdown": {
            "ML Model": ml_score,
            "Heuristics": rule_score,
            "Brand Scan": brand_score
        },
        "reasons": reasons,
        "status": status
    }
