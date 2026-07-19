import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      sender: "AI",
      text: "Hello! I am your AI CRM Assistant. How can I help you today?"
    }
  ]);

  const handleSend = async () => {
    if (!question.trim()) return;

    const userMessage = question;

    setMessages((prev) => [
      ...prev,
      {
        sender: "You",
        text: userMessage,
      },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          sender: "AI",
          text: data.response,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "AI",
          text: "❌ Unable to connect to AI server.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 w-full min-h-screen bg-gray-100">
        <Navbar />

        <div className="p-8">
          <h1 className="text-3xl font-bold mb-6">
            AI Assistant
          </h1>

          <div className="bg-white rounded-xl shadow-lg p-6 h-[550px] flex flex-col">

            <div className="flex-1 overflow-y-auto space-y-4">

              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg ${
                    msg.sender === "AI"
                      ? "bg-blue-100"
                      : "bg-green-100"
                  }`}
                >
                  <strong>{msg.sender}:</strong> {msg.text}
                </div>
              ))}

              {loading && (
                <div className="bg-gray-200 p-3 rounded-lg">
                  🤖 AI is typing...
                </div>
              )}

            </div>

            <div className="flex mt-6">

              <input
                type="text"
                placeholder="Ask AI anything..."
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSend();
                  }
                }}
                className="flex-1 border rounded-l-lg p-3"
              />

              <button
                onClick={handleSend}
                className="bg-blue-700 text-white px-6 rounded-r-lg hover:bg-blue-800"
              >
                Send
              </button>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}