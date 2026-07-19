from app.database.database import SessionLocal
from app.database.models import Interaction


# ----------------------------------
# Tool 1
# Log Interaction
# ----------------------------------

def log_interaction_tool(data):

    db = SessionLocal()

    interaction = Interaction(
        hcp=data["hcp_name"],
        interaction_type=data["interaction_type"],
        date=data["date"],
        time=data["time"],
        attendees=data["attendees"],
        topics_discussed=data["topics_discussed"],
        materials_shared=data["materials_shared"],
        samples_distributed=data["samples_distributed"],
        sentiment=data["sentiment"],
        outcomes=data["outcomes"],
        follow_up=data["follow_up"],
        summary=data["summary"],
    )

    db.add(interaction)
    db.commit()
    db.close()

    return "Interaction Saved"


# ----------------------------------
# Tool 2
# Edit Interaction
# ----------------------------------

def edit_interaction_tool(interaction_id, updates):

    db = SessionLocal()

    interaction = db.query(Interaction).filter(
        Interaction.id == interaction_id
    ).first()

    if not interaction:
        return "Interaction Not Found"

    for key, value in updates.items():
        if hasattr(interaction, key):
            setattr(interaction, key, value)

    db.commit()
    db.close()

    return "Interaction Updated"


# ----------------------------------
# Tool 3
# Search HCP
# ----------------------------------

def search_hcp_tool(name):

    db = SessionLocal()

    result = db.query(Interaction).filter(
        Interaction.hcp.contains(name)
    ).all()

    db.close()

    return result


# ----------------------------------
# Tool 4
# Dashboard Summary
# ----------------------------------

def dashboard_summary_tool():

    db = SessionLocal()

    total = db.query(Interaction).count()

    positive = db.query(Interaction).filter(
        Interaction.sentiment == "Positive"
    ).count()

    db.close()

    return {
        "total_interactions": total,
        "positive_interactions": positive
    }


# ----------------------------------
# Tool 5
# Follow-up Reminder
# ----------------------------------

def followup_tool():

    db = SessionLocal()

    followups = db.query(Interaction).filter(
        Interaction.follow_up != ""
    ).all()

    db.close()

    return followups