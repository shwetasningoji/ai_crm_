from langgraph.graph import StateGraph, END

from app.langgraph.state import InteractionState
from app.langgraph.nodes import chatbot_node

workflow = StateGraph(InteractionState)

workflow.add_node("chatbot", chatbot_node)

workflow.set_entry_point("chatbot")

workflow.add_edge("chatbot", END)

graph = workflow.compile()