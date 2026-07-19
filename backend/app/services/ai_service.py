from app.langgraph.graph import graph

def ask_ai(message: str):

    print("Calling LangGraph...")

    result = graph.invoke({
        "message": message
    })

    print(result)

    return result["response"]