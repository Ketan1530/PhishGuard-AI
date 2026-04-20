import difflib
from urllib.parse import urlparse

BRANDS = [
    "google", "microsoft", "paypal", "amazon", "apple", "facebook", 
    "instagram", "netflix", "linkedin", "github", "sbi", "hdfc", "icici",
    "twitter", "dropbox", "adobe", "yahoo", "outlook", "bankofamerica"
]

def detect_brand_spoof(url: str):
    parsed = urlparse(url)
    domain = parsed.netloc.lower()
    
    # Remove TLD and subdomains for better matching
    parts = domain.split('.')
    if len(parts) > 1:
        # Simple heuristic: take the second to last part (e.g., 'paypal' from 'www.paypal.com')
        # This is a bit naive but works for MVP
        main_token = parts[-2]
    else:
        main_token = domain

    spoof_detected = False
    matched_brand = None
    similarity_score = 0
    reason = ""

    for brand in BRANDS:
        # If the brand is exactly in the token but the token is not EXACTLY the brand
        # e.g. 'secure-paypal.com' or 'paypa1.com'
        if brand in main_token and main_token != brand:
            spoof_detected = True
            matched_brand = brand
            similarity_score = 100
            reason = f"Domain contains brand name '{brand}' in a suspicious way."
            break
        
        # Check similarity
        ratio = difflib.SequenceMatcher(None, main_token, brand).ratio()
        if 0.7 < ratio < 1.0: # Close match but not exact
            spoof_detected = True
            matched_brand = brand
            similarity_score = int(ratio * 100)
            reason = f"Domain looks very similar to brand '{brand}' ({similarity_score}% match)."
            break

    return {
        "spoof_detected": spoof_detected,
        "matched_brand": matched_brand,
        "similarity_score": similarity_score,
        "reason": reason
    }
