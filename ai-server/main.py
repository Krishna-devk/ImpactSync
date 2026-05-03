import json
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from services.task_enhancer import enhance_task
from services.skill_extractor import extract_skills
from services.impact_estimator import estimate_impact

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "AI Service Running"}

@app.post("/enhance-task")
def enhance(data: dict):
    # data expects {"description": "raw text"}
    result = enhance_task(data.get("description", ""))
    return {"result": result}

@app.post("/extract-skills")
def skills(data: dict):
    result = extract_skills(data.get("text", ""))
    return {"skills": result}

@app.post("/estimate-impact")
def impact(data: dict):
    result = estimate_impact(data.get("description", ""))
    return {"result": result}
