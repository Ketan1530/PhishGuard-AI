import joblib
import os
import logging
from pathlib import Path

# --- SYSTEM CONFIG ---
logger = logging.getLogger(__name__)

# 1. ABSOLUTE PATH DISCOVERY
# This file is in backend/services/, so .parent.parent is backend/, .parent.parent.parent is project root
BASE_DIR = Path(__file__).resolve().parent.parent.parent
MODEL_FILE_PATH = BASE_DIR / "models" / "phishing_model.joblib"

# 2. GRACEFUL FALLBACK: HEURISTIC ANALYZER
class HeuristicAnalyzer:
    """Fallback engine that uses structural logic if the ML Model is missing."""
    def predict_proba(self, feature_vector):
        # Index 12 is suspicious_keyword_count, Index 0 is url_length
        keywords = feature_vector[0][12]
        length = feature_vector[0][0]
        
        # Calculate a deterministic heuristic score
        score = (keywords * 0.2) + (0.15 if length > 75 else 0)
        prob = min(0.85, max(0.05, score))
        return [[1 - prob, prob]]

def load_model():
    """Initializes the model or the fallback analyzer."""
    if not MODEL_FILE_PATH.exists():
        logger.debug(f"📡 PhishGuard Core: [Heuristic Mode Active] - Model not found at {MODEL_FILE_PATH}")
        print("📡 PhishGuard Core: [Heuristic Mode Active]")
        return HeuristicAnalyzer()
    
    try:
        model = joblib.load(MODEL_FILE_PATH)
        print("📡 PhishGuard Core: [Neural Model Loaded]")
        return model
    except Exception as e:
        logger.debug(f"📡 PhishGuard Core: [Heuristic Mode Active] - Load Error: {e}")
        print("📡 PhishGuard Core: [Heuristic Mode Active]")
        return HeuristicAnalyzer()

# Initialize the engine once at module load
MODEL_ENGINE = load_model()

def predict_phishing(features):
    """
    Standardized inference bridge.
    Returns: (int_score, float_probability)
    """
    try:
        # Prepare feature vector for scikit-learn
        feature_vector = [[
            features['url_length'], features['hostname_length'], features['path_length'],
            features['query_length'], features['num_dots'], features['num_hyphens'],
            features['num_digits'], features['special_char_count'], features['has_ip'],
            features['has_at_symbol'], features['num_subdomains'], features['is_https'],
            features['suspicious_keyword_count'], features['has_fake_https'], features['is_shortened']
        ]]
        
        # Consistent API for both Model and HeuristicAnalyzer
        probs = MODEL_ENGINE.predict_proba(feature_vector)[0]
        probability = probs[1]
        return int(probability * 100), probability
        
    except Exception as e:
        logger.error(f"Inference Bridge Failure: {e}")
        return 40, 0.4  # Return a 'Suspicious' baseline on total failure
