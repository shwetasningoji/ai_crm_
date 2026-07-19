from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# APIs
from app.api.hcp import router as hcp_router
from app.api.ai import router as ai_router

# Database
from app.database.database import SessionLocal, engine
from app.database.models import Base, Interaction

# Create database tables (if they don't exist)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI CRM HCP Backend")

# ----------------------------------
# CORS
# ----------------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://localhost:5176",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
        "http://127.0.0.1:5175",
        "http://127.0.0.1:5176",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------------------------
# Register Routes
# ----------------------------------

app.include_router(hcp_router)
app.include_router(ai_router)

# ----------------------------------
# Home API
# ----------------------------------

@app.get("/")
def home():
    return {
        "message": "AI CRM Backend Running"
    }


# ----------------------------------
# Save Interaction
# ----------------------------------

@app.post("/log-interaction")
def log_interaction(data: dict):

    db = SessionLocal()

    interaction = Interaction(
        hcp=data.get("hcp", ""),
        interaction_type=data.get("interactionType", ""),
        date=data.get("date", ""),
        time=data.get("time", ""),
        attendees=data.get("attendees", ""),
        topics_discussed=data.get("topics", ""),
        materials_shared=data.get("materials", ""),
        samples_distributed=data.get("samples", ""),
        sentiment=data.get("sentiment", ""),
        outcomes=data.get("outcome", ""),
        follow_up=data.get("followUp", ""),
        summary=data.get("summary", "")
    )

    db.add(interaction)
    db.commit()
    db.refresh(interaction)

    response = {
        "status": "success",
        "message": "Interaction Saved Successfully",
        "interaction_id": interaction.id
    }

    db.close()

    return response