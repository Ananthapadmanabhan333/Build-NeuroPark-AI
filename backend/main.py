from fastapi import FastAPI, UploadFile, File, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
import sys
import os

# Add parent directory to path to import ml_core
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from ml_core.models import VoiceBiomarkerModel, GaitAnalysisEngine, MultimodalFusionNetwork
from backend.llm_engine import MedicalLLMEngine

llm_engine = MedicalLLMEngine()

app = FastAPI(title="NeuroPark AI API", version="1.0.0")

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PatientData(BaseModel):
    patient_id: str
    age: int
    gender: str
    symptoms: list[str]

@app.get("/health")
def health_check():
    return {"status": "ok", "message": "NeuroPark AI Backend is running"}

@app.post("/predict")
def predict_parkinsons(data: PatientData):
    # Dummy integration point for unified prediction
    return {"disease_probability": 0.85, "confidence_score": 0.92, "severity_level": "Early Parkinson's"}

@app.post("/voice-analysis")
async def voice_analysis(file: UploadFile = File(...)):
    # Handle Wav2Vec2/HuBERT processing here
    return {"status": "success", "filename": file.filename, "biomarkers": {"jitter": 0.05, "shimmer": 0.03}}

@app.post("/gait-analysis")
async def gait_analysis(file: UploadFile = File(...)):
    # Handle Video Swin Transformer processing here
    return {"status": "success", "filename": file.filename, "gait_score": 85}

@app.post("/handwriting-analysis")
async def handwriting_analysis(file: UploadFile = File(...)):
    # Handle CNN/ViT processing here
    return {"status": "success", "filename": file.filename, "tremor_detected": True}

@app.post("/forecast")
def forecast_progression(data: PatientData):
    # Progression forecasting
    return {"trajectory": "moderate decline", "risk_curves": {}}

@app.post("/report")
def generate_report(data: PatientData):
    # Dummy ML predictions
    ml_preds = {"disease_probability": 0.88, "severity_level": "Early Parkinson's"}
    report = llm_engine.generate_clinical_report(data, ml_preds)
    return report

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
