
# REVEAL PRO - Neural Scanning Elite Platform 🚀

## Overview
REVEAL PRO is a high-end AI-powered structural analysis platform. It utilizes Google's Gemini Vision models to perform deep neural scans on objects, revealing internal structures, thermal signatures, and mechanical components.

## Features
- **4 Advanced Scanning Modes:** X-Ray, Thermal, Structural, and Mechanical.
- **Ultra HD Processing:** Support for Gemini 3 Pro models.
- **Live Comparison Slider:** Real-time side-by-side analysis.
- **Neural Terminal:** Real-time logging of the AI thought process.
- **Export System:** High-quality PNG downloads with metadata.
- **Scan History:** Persistent session storage for recent scans.

## Setup Instructions
1. **API Key:** This application requires a Google Gemini API Key.
   - Obtain your key from [Google AI Studio](https://aistudio.google.com/).
   - In a production environment, ensure the key is stored securely in `process.env.API_KEY`.
2. **Environment:** 
   - The app uses ES Modules directly. 
   - Serve the files using any modern web server (e.g., VS Code Live Server, Nginx, or Vercel).
3. **Deployment:**
   - Simply upload the root directory to your hosting provider.
   - Ensure the `index.html` is the entry point.

## Technology Stack
- **Frontend:** React 19, TypeScript.
- **Styling:** Tailwind CSS.
- **Icons:** Lucide React.
- **AI Engine:** @google/genai (Gemini 2.5/3).

---
© 2025 REVEAL PRO Systems. All rights reserved.
