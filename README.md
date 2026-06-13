# NeuroPark AI 🧠
**Parkinson's Early Detection, Progression Forecasting & Neurological Digital Twin Platform**

NeuroPark AI is a comprehensive, multimodal deep learning platform designed to revolutionize the clinical management of Parkinson's Disease (PD). By integrating voice, gait, handwriting, and continuous wearable sensor data, the platform constructs a personalized **Neurological Digital Twin** capable of early detection, progression forecasting, and Explainable AI (XAI) driven clinical decision support.

## 🌟 Key Features

*   **Early Detection Engine**: Identify prodromal biomarkers years before severe motor symptoms appear.
*   **Multimodal Inference**:
    *   🎙️ **Voice**: Acoustic analysis for vocal tremor and speech degradation (simulated via Wav2Vec2).
    *   🚶 **Gait**: Vision-based analysis for step length, freezing of gait, and postural stability.
    *   ✍️ **Handwriting**: Spatial analysis of spiral drawing and signatures.
    *   ⌚ **Wearables**: Continuous monitoring of accelerometer/gyroscope data.
*   **Progression Forecasting**: Deep Progression Networks to predict motor decline over a 1-5 year horizon.
*   **Explainable AI**: Integrated SHAP and GradCAM mechanisms for clinically interpretable results.
*   **Medical RAG Pipeline**: Automated clinical report generation based on the Movement Disorder Society Guidelines using an integrated Medical LLM Engine.

## 🏗️ Architecture

The repository is structured as a monorepo containing:
*   `/ml_core`: PyTorch skeletons for all multimodal deep learning models and fusion networks.
*   `/backend`: FastAPI application serving predictions and LLM-generated reports.
*   `/frontend`: A modern, glassmorphic React (Vite) application built with TailwindCSS.
*   `/data_pipeline`: Scripts for MLflow experiment tracking.
*   `/deployment`: Kubernetes manifests, Helm charts, and NGINX configurations for production deployment.
*   `/research`: Foundational drafts and methodology documentation for academic publication.

## 🚀 Getting Started

### Prerequisites
*   Node.js v20+
*   Python 3.10+
*   Docker & Docker Compose

### Local Development (Frontend)

To view the frontend UI:
```bash
cd frontend
npm install
npm run dev
```
Navigate to `http://localhost:5173`.

### Local Deployment (Full Stack)

To run the entire platform locally using Docker:
```bash
docker-compose up --build
```
*   **Frontend**: `http://localhost:5173`
*   **Backend API**: `http://localhost:8000`

## 🛡️ Security & Compliance
NeuroPark AI is designed with HIPAA and GDPR compliance in mind, featuring JWT authentication and secure audit logging integrated into the FastAPI backend.

## 📝 License
This project is proprietary and built for clinical and research applications.
