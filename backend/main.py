from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional

app = FastAPI(title="CareerPilot AI", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

JOBS = [
    {"id": 1, "title": "Frontend Developer", "company": "Webline India", "location": "Pune", "required_skills": ["React", "TypeScript", "Figma"]},
    {"id": 2, "title": "Java Developer Intern", "company": "Infosys", "location": "Bengaluru", "required_skills": ["Java", "Spring", "SQL"]},
    {"id": 3, "title": "Full Stack Developer", "company": "TCS", "location": "Mumbai", "required_skills": ["React", "Node.js", "MongoDB"]},
]

class Profile(BaseModel):
    name: str = "Soniya Ukey"
    education: str = "B.Tech Computer Science"
    experience_level: str = "Fresher"
    skills: list[str] = ["Java", "Python", "React", "SQL"]
    preferred_role: str = "Full Stack Developer"
    preferred_location: str = "Bengaluru"

class ChatRequest(BaseModel):
    message: str

class InterviewAnswer(BaseModel):
    answer: str
    topic: str = "General"

@app.get("/health")
def health():
    return {"status": "healthy", "service": "CareerPilot AI"}

@app.get("/dashboard")
def dashboard():
    return {"resume_score": 82, "jobs_saved": 8, "interviews": 12, "profile_strength": 74}

@app.get("/jobs")
def get_jobs(location: Optional[str] = None, role: Optional[str] = None):
    results = JOBS
    if location:
        results = [job for job in results if location.lower() in job["location"].lower()]
    if role:
        results = [job for job in results if role.lower() in job["title"].lower()]
    return {"jobs": results}

@app.post("/jobs/match")
def match_jobs(profile: Profile):
    skills = {skill.lower() for skill in profile.skills}
    matches = []
    for job in JOBS:
        required = {skill.lower() for skill in job["required_skills"]}
        overlap = skills & required
        match = round(len(overlap) / len(required) * 100) if required else 0
        matches.append({**job, "match": match, "matched_skills": sorted(overlap), "missing_skills": sorted(required - overlap)})
    return {"matches": sorted(matches, key=lambda job: job["match"], reverse=True)}

@app.post("/resume/upload")
async def upload_resume(file: UploadFile = File(...)):
    if not file.filename.lower().endswith((".pdf", ".doc", ".docx")):
        return {"error": "Please upload a PDF or DOC/DOCX resume"}
    content = await file.read()
    if len(content) > 5 * 1024 * 1024:
        return {"error": "Resume must be smaller than 5 MB"}
    return {
        "filename": file.filename,
        "score": 82,
        "skills": ["Java", "Python", "React", "SQL", "Git"],
        "suggestions": [
            "Add measurable project achievements",
            "Include relevant Spring Boot keywords",
            "Improve project descriptions",
            "Quantify internship contributions",
        ],
    }

@app.post("/assistant/chat")
def assistant_chat(request: ChatRequest):
    message = request.message.lower()
    if "job" in message or "role" in message:
        reply = "I found strong matching opportunities. Frontend Developer at Webline India has the highest match in your profile."
    elif "resume" in message:
        reply = "Your resume is strongest around React and Java. Add measurable outcomes and REST API/Spring Boot keywords next."
    elif "interview" in message:
        reply = "Start with Java fundamentals or HR practice. I recommend explaining your project using the STAR framework."
    else:
        reply = "A strong next step is to align your resume, current skills, and a learning roadmap around Full Stack Development."
    return {"reply": reply, "agent": "Supervisor"}

@app.post("/interview/answer")
def evaluate_answer(request: InterviewAnswer):
    length = len(request.answer.strip().split())
    score = min(100, 60 + length // 3)
    return {
        "topic": request.topic,
        "practice_score": score,
        "feedback": [
            "Structure the answer with context, action, and result",
            "Include one concrete technical example",
            "Keep the explanation concise and specific",
        ],
        "disclaimer": "Practice feedback only; not an objective ability score.",
    }
