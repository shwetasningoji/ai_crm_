import os
import json

from dotenv import load_dotenv
from groq import Groq

from app.langgraph.tools import (
    log_interaction_tool,
    edit_interaction_tool,
    search_hcp_tool,
    dashboard_summary_tool,
    followup_tool,
)

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

SYSTEM_PROMPT = """
You are an AI Healthcare CRM Assistant.

Your job is to extract interaction details.

Return ONLY valid JSON.

{
  "hcp_name":"",
  "interaction_type":"",
  "date":"",
  "time":"",
  "attendees":"",
  "topics_discussed":"",
  "materials_shared":"",
  "samples_distributed":"",
  "sentiment":"",
  "outcomes":"",
  "follow_up":"",
  "summary":""
}
"""


def chatbot_node(state):

    response = client.chat.completions.create(

        model="llama-3.3-70b-versatile",

        messages=[
            {
                "role": "system",
                "content": SYSTEM_PROMPT
            },
            {
                "role": "user",
                "content": state["message"]
            }
        ],

        temperature=0

    )

    content = response.choices[0].message.content

    content = (
        content
        .replace("```json", "")
        .replace("```", "")
        .strip()
    )

    data = json.loads(content)

    # AI Agent automatically logs the interaction
    log_interaction_tool(data)

    return {
        "message": state["message"],
        "response": data
    }