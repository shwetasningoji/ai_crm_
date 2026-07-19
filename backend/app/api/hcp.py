from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import SessionLocal
from app.database.models import HCP, Interaction

router = APIRouter()


# ==========================================
# Database Session
# ==========================================
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ==========================================
# Dashboard API
# ==========================================
@router.get("/dashboard")
def dashboard(db: Session = Depends(get_db)):

    # Total HCPs
    total_hcps = db.query(HCP).count()

    # Total Interactions
    total_interactions = db.query(Interaction).count()

    # Pending Follow-ups
    pending_followups = (
        db.query(Interaction)
        .filter(Interaction.follow_up != "")
        .count()
    )

    # Today's Meetings
    today_meetings = (
        db.query(Interaction)
        .filter(Interaction.interaction_type == "Meeting")
        .count()
    )

    # Last 5 Interactions
    recent = (
        db.query(Interaction)
        .order_by(Interaction.id.desc())
        .limit(5)
        .all()
    )

    recent_interactions = []

    for i in recent:
        recent_interactions.append(
            {
                "id": i.id,
                "hcp": i.hcp,
                "interaction_type": i.interaction_type,
                "topics_discussed": i.topics_discussed,
            }
        )

    return {
        "total_hcps": total_hcps,
        "total_interactions": total_interactions,
        "pending_followups": pending_followups,
        "today_meetings": today_meetings,
        "recent_interactions": recent_interactions,
    }


# ==========================================
# Get All HCPs
# ==========================================
@router.get("/hcps")
def get_hcps(db: Session = Depends(get_db)):
    return db.query(HCP).all()


# ==========================================
# Get Single HCP
# ==========================================
@router.get("/hcps/{id}")
def get_hcp(id: int, db: Session = Depends(get_db)):

    doctor = db.query(HCP).filter(HCP.id == id).first()

    if doctor is None:
        return {"message": "HCP Not Found"}

    return doctor


# ==========================================
# Add New HCP
# ==========================================
@router.post("/hcps")
def create_hcp(data: dict, db: Session = Depends(get_db)):

    doctor = HCP(
        name=data["name"],
        specialization=data["specialization"],
        hospital=data["hospital"]
    )

    db.add(doctor)
    db.commit()
    db.refresh(doctor)

    return doctor


# ==========================================
# Update HCP
# ==========================================
@router.put("/hcps/{id}")
def update_hcp(id: int, data: dict, db: Session = Depends(get_db)):

    doctor = db.query(HCP).filter(HCP.id == id).first()

    if doctor is None:
        return {"message": "HCP Not Found"}

    doctor.name = data["name"]
    doctor.specialization = data["specialization"]
    doctor.hospital = data["hospital"]

    db.commit()
    db.refresh(doctor)

    return doctor


# ==========================================
# Delete HCP
# ==========================================
@router.delete("/hcps/{id}")
def delete_hcp(id: int, db: Session = Depends(get_db)):

    doctor = db.query(HCP).filter(HCP.id == id).first()

    if doctor is None:
        return {"message": "HCP Not Found"}

    db.delete(doctor)
    db.commit()

    return {
        "message": "Deleted Successfully"
    }