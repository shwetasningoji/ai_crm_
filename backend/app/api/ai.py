from fastapi import APIRouter, HTTPException
from app.services.ai_service import ask_ai
import traceback

router = APIRouter()

@router.post("/chat")
def chat(data: dict):
    try:
        print("=" * 60)
        print("REQUEST:", data)

        answer = ask_ai(data["message"])

        print("AI RESPONSE:", answer)

        return {
            "response": answer
        }

    except Exception as e:
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=str(e))