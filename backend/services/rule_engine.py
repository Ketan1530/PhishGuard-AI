def run_rules(features):
    triggered_rules = []
    rule_score = 0
    
    if features['has_ip']:
        rule = {
            "id": "HAS_IP_ADDRESS",
            "triggered": True,
            "severity": "high",
            "score": 30,
            "reason": "URL contains an IP address instead of a domain name."
        }
        triggered_rules.append(rule)
        rule_score += rule['score']

    if features['has_at_symbol']:
        rule = {
            "id": "HAS_AT_SYMBOL",
            "triggered": True,
            "severity": "medium",
            "score": 20,
            "reason": "URL contains '@' symbol, which can be used to hide the real destination."
        }
        triggered_rules.append(rule)
        rule_score += rule['score']

    if features['num_subdomains'] >= 3:
        rule = {
            "id": "TOO_MANY_SUBDOMAINS",
            "triggered": True,
            "severity": "medium",
            "score": 15,
            "reason": "URL has an unusually high number of subdomains."
        }
        triggered_rules.append(rule)
        rule_score += rule['score']

    if features['url_length'] > 75:
        rule = {
            "id": "URL_TOO_LONG",
            "triggered": True,
            "severity": "low",
            "score": 10,
            "reason": "The URL is unusually long, which is common in phishing."
        }
        triggered_rules.append(rule)
        rule_score += rule['score']

    if features['suspicious_keyword_count'] > 0:
        rule = {
            "id": "HAS_SUSPICIOUS_KEYWORD",
            "triggered": True,
            "severity": "medium",
            "score": 15,
            "reason": f"URL contains suspicious keywords: {features['suspicious_keyword_count']} found."
        }
        triggered_rules.append(rule)
        rule_score += rule['score']

    if features['is_shortened']:
        rule = {
            "id": "USES_SHORTENER",
            "triggered": True,
            "severity": "medium",
            "score": 20,
            "reason": "URL uses a known link shortener service."
        }
        triggered_rules.append(rule)
        rule_score += rule['score']

    if features['has_fake_https']:
        rule = {
            "id": "HTTPS_TOKEN_IN_DOMAIN",
            "triggered": True,
            "severity": "high",
            "score": 25,
            "reason": "URL contains 'https' in the domain name to mislead users."
        }
        triggered_rules.append(rule)
        rule_score += rule['score']

    if not features['is_https']:
        rule = {
            "id": "NOT_HTTPS",
            "triggered": True,
            "severity": "medium",
            "score": 20,
            "reason": "The connection to this website is not secure (HTTP)."
        }
        triggered_rules.append(rule)
        rule_score += rule['score']

    # Cap rule score at 100
    rule_score = min(100, rule_score)
    
    return triggered_rules, rule_score
