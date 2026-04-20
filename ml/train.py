import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, accuracy_score
import joblib
import os
import sys

# Add backend to path to reuse feature extractor
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..')))
from backend.services.feature_extractor import extract_features

def train_model():
    print("Starting ML training...")
    
    # Load and sample data to keep it fast for hackathon
    # phishing_dataset.csv: 0=Phishing, 1=Legitimate (as per my investigation)
    df = pd.read_csv('dataset/phishing_dataset.csv')
    
    # Take a smaller sample for speed
    df_sample = df.sample(n=20000, random_state=42)
    
    urls = df_sample['URL'].tolist()
    # Invert labels: we want 1=Phishing, 0=Legitimate for our model logic
    labels = [1 if l == 0 else 0 for l in df_sample['label'].tolist()]
    
    print(f"Extracting features for {len(urls)} URLs...")
    feature_list = []
    for i, url in enumerate(urls):
        if i % 5000 == 0:
            print(f"Processed {i}/{len(urls)}")
        try:
            f = extract_features(str(url))
            feature_vector = [
                f['url_length'],
                f['hostname_length'],
                f['path_length'],
                f['query_length'],
                f['num_dots'],
                f['num_hyphens'],
                f['num_digits'],
                f['special_char_count'],
                f['has_ip'],
                f['has_at_symbol'],
                f['num_subdomains'],
                f['is_https'],
                f['suspicious_keyword_count'],
                f['has_fake_https'],
                f['is_shortened']
            ]
            feature_list.append(feature_vector)
        except:
            # If error, add a dummy or skip
            feature_list.append([0]*15)
            
    X = np.array(feature_list)
    y = np.array(labels)
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    print("Training Logistic Regression model...")
    model = LogisticRegression(max_iter=1000)
    model.fit(X_train, y_train)
    
    y_pred = model.predict(X_test)
    print(f"Accuracy: {accuracy_score(y_test, y_pred)}")
    print(classification_report(y_test, y_pred))
    
    # Save model
    os.makedirs('ml/artifacts', exist_ok=True)
    joblib.dump(model, 'ml/artifacts/phishing_model.joblib')
    print("Model saved to ml/artifacts/phishing_model.joblib")

if __name__ == "__main__":
    train_model()
