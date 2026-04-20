def calculate_risk(rule_score, ml_score, brand_score):
    # final_risk = 0.45 * rule_score + 0.40 * ml_score + 0.15 * brand_score
    
    final_score = (0.45 * rule_score) + (0.40 * ml_score) + (0.15 * brand_score)
    final_score = min(100, max(0, final_score))
    
    label = "Legitimate"
    if final_score >= 60:
        label = "Phishing"
    elif final_score >= 30:
        label = "Suspicious"
        
    risk_level = "Low"
    if final_score >= 70:
        risk_level = "High"
    elif final_score >= 40:
        risk_level = "Medium"
        
    return int(final_score), label, risk_level
