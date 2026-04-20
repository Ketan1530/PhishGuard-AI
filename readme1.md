You are a senior software architect, cybersecurity engineer, browser extension engineer, and hackathon mentor.

Your task is to generate a complete working project from scratch for a:

CHROME EXTENSION BASED PHISHING WEBSITE DETECTION SYSTEM

IMPORTANT:
- This is a 2-day hackathon prototype.
- The MAIN PRODUCT is a Chrome Extension, not a web app.
- Any Python backend must only act as a lightweight local analysis engine.
- Prioritize simplicity, local runnability, demo readiness, modularity, and explainability.
- Avoid overengineering.
- Use lightweight components only.
- The project must be easy to run locally and easy to present.

==================================================
PRIMARY PRODUCT GOAL
==================================================

Build a Chrome Extension that detects phishing websites in real time by analyzing the current tab URL and showing:

1. phishing / suspicious / legitimate classification
2. extracted URL features
3. rule-based findings
4. machine learning result
5. brand spoof detection result
6. risk score
7. explainable reasons for the decision

The extension should work as the main interface.

==================================================
CORE PRODUCT REQUIREMENT
==================================================

The extension should:
- detect the active tab URL
- analyze it in near real time
- show a clear verdict in the popup
- optionally show a warning banner or notification for risky URLs
- call a local Python backend API for analysis
- remain lightweight and hackathon-friendly

==================================================
ARCHITECTURE REQUIREMENT
==================================================

Use this architecture:

1. Chrome Extension (main app)
   - manifest.json (Manifest V3)
   - popup.html
   - popup.js
   - popup.css
   - background.js or service_worker.js
   - optional content.js
   - icons/
   - utils if needed

2. Local Python backend (supporting engine only)
   - FastAPI
   - feature extraction
   - rule engine
   - ML inference
   - brand spoof detection
   - risk scoring
   - explainability
   - localhost API for extension communication

The extension is the product.
The backend is just the local analysis service.

==================================================
STRICT CONSTRAINTS
==================================================

- No heavy infrastructure
- No cloud dependency
- Must run locally
- Python backend only if needed for ML/rules
- Keep the backend minimal
- No database required
- No Docker required
- No large deep learning models
- No unnecessary dashboards
- No admin panel
- No distributed architecture

==================================================
WHAT YOU MUST GENERATE
==================================================

Generate the full project with code files for:

A. Chrome Extension
- manifest.json
- popup.html
- popup.css
- popup.js
- background.js or service_worker.js
- content.js (only if necessary)
- icons placeholder guidance
- extension README instructions

B. Python Backend
- FastAPI app
- API routes
- request/response schemas
- URL feature extraction
- rule engine
- lightweight ML inference
- brand spoof detection
- risk scoring
- explainability module

C. ML pipeline
- train.py
- model save/load
- sample CSV
- artifacts folder
- feature consistency handling

D. Project support files
- root README.md
- requirements.txt
- .gitignore
- sample data
- test URLs
- local run instructions

==================================================
EXTENSION FUNCTIONAL REQUIREMENTS
==================================================

The Chrome extension must do the following:

1. On popup open:
- detect current active tab URL
- display the URL being analyzed
- send the URL to local FastAPI backend
- receive phishing analysis result
- render the result cleanly

2. Popup should show:
- current URL
- final label: Legitimate / Suspicious / Phishing
- risk score
- risk level color
- short explanation
- triggered rules
- brand spoof result
- model confidence
- analyze again / refresh button

3. Optional:
- badge text on extension icon like SAFE / WARN / RISK
- warning notification for phishing result
- content script banner injected into suspicious/phishing pages

Keep optional features simple and easy to demo.

==================================================
MANIFEST V3 REQUIREMENT
==================================================

Use Manifest V3.

Include correct permissions such as only what is needed, for example:
- activeTab
- tabs
- storage only if truly needed
- host_permissions for localhost backend access if required
- scripting only if content script/banner is used

Use a service worker compatible structure.

Make the extension easy to load as an unpacked extension in Chrome.

==================================================
LOCAL BACKEND COMMUNICATION REQUIREMENT
==================================================

The extension should communicate with a local FastAPI backend using fetch to localhost.

Assume backend runs on:
http://127.0.0.1:8000

Design manifest and code so local API calls work in development.
Handle backend unavailable errors gracefully in the popup.

If backend is unreachable, show a helpful message like:
"Local phishing analysis engine is not running."

==================================================
BACKEND REQUIREMENT
==================================================

The backend should expose APIs such as:

GET /health
POST /analyze-url
POST /extract-features
GET /brands

POST /analyze-url is the main endpoint.

Request:
{
  "url": "http://secure-paypal-login-example.com/verify-account"
}

Response should include:
- input_url
- normalized_url
- final_label
- risk_score
- risk_level
- ml_prediction
- rule_engine
- brand_spoof
- features
- explanations

==================================================
DETECTION REQUIREMENTS
==================================================

The detection engine must include:

1. URL-based phishing detection
2. Feature extraction from URL
3. Rule-based detection
4. Machine learning model (lightweight)
5. Brand spoof detection (string similarity)
6. Risk scoring system
7. Explainable output

==================================================
FEATURE EXTRACTION REQUIREMENT
==================================================

Implement fast URL lexical feature extraction, including:
- url length
- hostname length
- path length
- query length
- number of dots
- number of hyphens
- number of digits
- special character count
- contains IP address
- contains @
- suspicious keywords
- number of subdomains
- scheme is HTTPS or not
- fake https token misuse
- known URL shortener usage
- repeated slashes
- entropy-like irregularity if lightweight
- tld / token risk flags if simple

Keep it deterministic and fast.

==================================================
RULE ENGINE REQUIREMENT
==================================================

Implement a clear rule engine where each rule returns:
- rule_id
- triggered
- severity
- score
- reason

Example rules:
- HAS_IP_ADDRESS
- HAS_AT_SYMBOL
- TOO_MANY_SUBDOMAINS
- URL_TOO_LONG
- HAS_SUSPICIOUS_KEYWORD
- DOMAIN_HAS_HYPHEN
- USES_SHORTENER
- HTTPS_TOKEN_IN_DOMAIN
- EXCESSIVE_DIGITS

==================================================
ML REQUIREMENT
==================================================

Use a lightweight classical ML model.

Preferred:
- Logistic Regression
Fallback:
- Random Forest

Requirements:
- train.py
- feature extraction reuse
- save model with joblib
- inference probability
- simple evaluation metrics
- local artifact loading

The ML model should only use extracted URL features for MVP.

==================================================
BRAND SPOOF REQUIREMENT
==================================================

Implement brand spoof detection using:
- brands.json or config list
- normalized domain token extraction
- RapidFuzz or equivalent similarity logic
- simple heuristics for brand-like deception

Return:
- spoof_detected
- matched_brand
- similarity_score
- suspicious_tokens
- reason

Include sample brands:
Google, Microsoft, PayPal, Amazon, Apple, Facebook, Instagram, Netflix, LinkedIn, GitHub, SBI, HDFC, ICICI

==================================================
RISK SCORING REQUIREMENT
==================================================

Use a transparent formula.

Suggested default:
final_risk =
  0.45 * rule_score +
  0.40 * ml_score +
  0.15 * brand_score

Thresholds:
- 0–29 Legitimate
- 30–59 Suspicious
- 60–100 Phishing

Document clearly.
Keep it explainable.

==================================================
EXPLAINABILITY REQUIREMENT
==================================================

The response must include:
1. short explanation
2. detailed explanation
3. score breakdown

Example short explanation:
"This page looks risky because the URL is unusually long, contains suspicious keywords, and appears to imitate PayPal."

Detailed explanation should mention:
- top triggered rules
- key suspicious features
- ML confidence
- brand spoof finding
- why final score is high or low

==================================================
POPUP UI REQUIREMENT
==================================================

The popup UI must be simple and polished.

Show:
- extension title
- current tab URL
- status badge
- risk score bar
- short explanation
- triggered rules list
- brand spoof card
- model confidence
- backend status
- refresh / analyze button

Use clean CSS and make it look hackathon-demo ready.

==================================================
OPTIONAL CONTENT SCRIPT REQUIREMENT
==================================================

If implemented, content.js may inject a warning banner into pages classified as phishing or suspicious.

Banner should show:
- warning title
- risk score
- short explanation
- dismiss button

Keep it minimal.
Do not make it complex.

==================================================
FOLDER STRUCTURE REQUIREMENT
==================================================

Use a clean structure like:

phishing-extension-detector/
│
├── README.md
├── requirements.txt
├── .gitignore
│
├── extension/
│   ├── manifest.json
│   ├── popup.html
│   ├── popup.css
│   ├── popup.js
│   ├── background.js
│   ├── content.js
│   ├── icons/
│   │   ├── icon16.png
│   │   ├── icon48.png
│   │   └── icon128.png
│   └── utils/
│       └── api.js
│
├── backend/
│   ├── main.py
│   ├── schemas.py
│   ├── config.py
│   ├── routes/
│   │   └── analyze.py
│   ├── services/
│   │   ├── detector.py
│   │   ├── feature_extractor.py
│   │   ├── rule_engine.py
│   │   ├── brand_spoof.py
│   │   ├── risk_scorer.py
│   │   ├── explainer.py
│   │   └── model_inference.py
│   └── utils/
│       └── url_utils.py
│
├── ml/
│   ├── train.py
│   ├── pipeline.py
│   └── artifacts/
│       ├── phishing_model.joblib
│       └── metadata.json
│
├── data/
│   ├── sample_urls.csv
│   └── brands.json
│
└── tests/
    ├── test_api.py
    ├── test_features.py
    └── test_rules.py

You may refine this slightly, but keep extension-first design.

==================================================
README REQUIREMENT
==================================================

The README must present the project as a Chrome Extension first.

Include:
- project overview
- problem statement
- why browser-level phishing detection matters
- architecture
- extension workflow
- backend workflow
- installation
- model training
- run backend
- load unpacked extension in Chrome
- how to test with sample URLs
- limitations
- future improvements
- hackathon demo points

==================================================
IMPORTANT IMPLEMENTATION ORDER
==================================================

Build in this order:

PHASE 1
- backend feature extractor
- backend rule engine
- backend risk scoring
- backend explainability
- analyze-url API

PHASE 2
- ML training and inference
- brand spoof detection
- integrate final detector

PHASE 3
- Chrome extension popup
- active tab URL reading
- localhost API call
- popup rendering
- graceful error handling

PHASE 4
- badge/notification/banner optional enhancements
- tests
- README polish

==================================================
WHAT TO AVOID
==================================================

Do NOT:
- generate a Streamlit app as the main product
- build a dashboard-first solution
- create heavy frontend frameworks unnecessarily
- use cloud APIs
- use deep learning for MVP
- use complex deployment requirements
- make the architecture bigger than needed

==================================================
FINAL DELIVERY STYLE
==================================================

Generate the full project as code files.

For every file:
- show relative file path
- then full file content

At the end provide:
1. install command
2. model training command
3. backend run command
4. how to load extension in Chrome
5. how to test the extension
6. a 2-minute hackathon demo script

Now generate the complete project.