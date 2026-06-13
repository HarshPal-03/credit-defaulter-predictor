from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

import pandas as pd
import joblib

from schemas import CreditRequest

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIR = BASE_DIR.parent / "frontend"

app.mount(
    "/static",
    StaticFiles(directory=str(FRONTEND_DIR)),
    name="static"
)

model = joblib.load("model.pkl")

@app.get("/")
async def home():
    return FileResponse(FRONTEND_DIR / "index.html")


@app.get("/health")
async def health():
    return {"message": "API Running"}

@app.post("/predict")
def predict(data: CreditRequest):

    input_df = pd.DataFrame([data.model_dump()])

    prediction = model.predict(input_df)[0]

    probability = model.predict_proba(input_df)[0][1]

    result = (
        "Likely Default"
        if prediction == 1
        else "No Default"
    )

    return {
        "prediction": result,
        "risk_probability": round(float(probability) * 100, 2)
    }