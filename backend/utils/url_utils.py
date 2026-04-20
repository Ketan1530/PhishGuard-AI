from urllib.parse import urlparse
import re

def normalize_url(url: str) -> str:
    if not url.startswith(('http://', 'https://')):
        url = 'http://' + url
    return url

def get_domain(url: str) -> str:
    parsed = urlparse(normalize_url(url))
    return parsed.netloc

def get_path(url: str) -> str:
    parsed = urlparse(normalize_url(url))
    return parsed.path
