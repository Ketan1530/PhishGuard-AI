Act as a Senior Frontend Engineer. I need to finalize the 'Report.jsx' page. It must display a professional 'Executive Security Audit' and allow the user to download it as a high-quality PDF.

Please provide the code for the following:

### 1. The Audit Layout (The Report)
- Create a clean, 'A4-style' report container within the page.
- **Header:** Include the PhishGuard Logo, a 'CONFIDENTIAL' watermark, and the user's name: 'Manas Hitendra Bramhankar'.
- **Stats Section:** A grid showing: [Total Scans, Phishing Threats Detected, Protection Level (%)].
- **Detailed Log Table:** A list of the 5 most recent Gmail scans (Sender, Subject, Verdict).
- **AI Summary:** A section titled 'CyberGuard Neural Assessment' containing a 3-sentence summary of the user's current security posture.

### 2. PDF Download Logic
- Use the 'jspdf' and 'html2canvas' libraries to capture the report container and save it as a PDF.
- Add a 'Download PDF Report' button with a glowing 'Shield' icon.
- Ensure the PDF styling preserves the dark theme or switches to a professional 'Print-Friendly' white theme (whichever looks more elite).

### 3. State Integration
- Pull the 'Threat Count' and 'Email Logs' from the global state (or mock them if state isn't ready).

### 4. Installation
- Provide the 'npm install' command for 'jspdf' and 'html2canvas'.

Provide the complete 'Report.jsx' code and the PDF generation function.