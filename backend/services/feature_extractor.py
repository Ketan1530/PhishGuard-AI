from urllib.parse import urlparse
import re
import ipaddress

def extract_features(url: str):
    parsed = urlparse(url)
    hostname = parsed.netloc
    path = parsed.path
    query = parsed.query
    
    features = {}
    features['url_length'] = len(url)
    features['hostname_length'] = len(hostname)
    features['path_length'] = len(path)
    features['query_length'] = len(query)
    features['num_dots'] = url.count('.')
    features['num_hyphens'] = url.count('-')
    features['num_digits'] = sum(c.isdigit() for c in url)
    features['special_char_count'] = len(re.findall(r'[^a-zA-Z0-9\s]', url))
    
    # Contains IP address
    has_ip = 0
    try:
        potential_ip = hostname.split(':')[0]
        ipaddress.ip_address(potential_ip)
        has_ip = 1
    except ValueError:
        pass
    features['has_ip'] = has_ip
    
    features['has_at_symbol'] = 1 if '@' in url else 0
    features['num_subdomains'] = max(0, hostname.count('.') - 1)
    features['is_https'] = 1 if parsed.scheme == 'https' else 0
    
    # Suspicious keywords
    keywords = ['login', 'verify', 'update', 'secure', 'account', 'banking', 'confirm', 'signin', 'ebayisapi', 'webscr']
    features['suspicious_keyword_count'] = sum(1 for kw in keywords if kw in url.lower())
    
    # Fake HTTPS token in domain
    features['has_fake_https'] = 1 if 'https' in hostname.lower() else 0
    
    # URL shortener usage
    shorteners = ['bit.ly', 'goo.gl', 'tinyurl.com', 't.co', 'ow.ly', 'is.gd', 'buff.ly', 'adf.ly']
    features['is_shortened'] = 1 if any(s in hostname.lower() for s in shorteners) else 0

    return features
