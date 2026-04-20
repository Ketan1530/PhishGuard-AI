def generate_explanation(label, risk_score, triggered_rules, brand_result):
    if label == "Legitimate" and risk_score < 30:
        return "This website appears to be safe based on our analysis.", "No significant phishing indicators were detected in the URL structure or domain."

    short_explanations = []
    
    if brand_result['spoof_detected']:
        short_explanations.append(f"appears to imitate {brand_result['matched_brand']}")
    
    if any(r['id'] == 'HAS_IP_ADDRESS' for r in triggered_rules):
        short_explanations.append("uses an IP address instead of a domain")
        
    if any(r['id'] == 'HAS_FAKE_HTTPS' for r in triggered_rules):
        short_explanations.append("misuses 'https' in the domain")

    if any(r['id'] == 'HAS_SUSPICIOUS_KEYWORD' for r in triggered_rules):
        short_explanations.append("contains suspicious keywords")

    if not short_explanations and triggered_rules:
        short_explanations.append("has several suspicious URL patterns")

    reason_str = ", ".join(short_explanations)
    short_msg = f"This page looks {label.lower()} because the URL {reason_str}."
    
    detailed_msg = "The analysis found the following issues:\n"
    for rule in triggered_rules:
        detailed_msg += f"- {rule['reason']}\n"
    
    if brand_result['spoof_detected']:
        detailed_msg += f"- {brand_result['reason']}\n"

    return short_msg, detailed_msg
