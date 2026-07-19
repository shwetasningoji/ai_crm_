import axios from "axios";
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function LogInteraction() {

  const [formData, setFormData] = useState({
    hcp: "",
    interactionType: "",
    date: "",
    time: "",
    attendees: "",
    topics: "",
    materials: "",
    samples: "",
    sentiment: "",
    outcome: "",
    followUp: "",
    summary: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiMessage, setAiMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  //-----------------------------------------
  // SAVE INTERACTION
  //-----------------------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await axios.post(
        "http://127.0.0.1:8000/log-interaction",
        formData
      );

      alert(response.data.message);

    } catch (err) {
      alert("Failed to save interaction");
    }
  };

  //-----------------------------------------
  // AI
  //-----------------------------------------

  const sendToAI = async () => {

    if (message.trim() === "") {
      alert("Please enter interaction details.");
      return;
    }

    setLoading(true);

    try {

      const res = await axios.post(
        "http://127.0.0.1:8000/chat",
        {
          message: message,
        }
      );

      const data = res.data.response;

      setAiMessage(`
🤖 AI Assistant

Interaction Parsed Successfully

✔ HCP : ${data.hcp_name}

✔ Interaction : ${data.interaction_type}

✔ Product : ${data.topics_discussed}

✔ Sentiment : ${data.sentiment}

✔ Follow-up : ${data.follow_up}

✔ Summary Generated

The structured form has been auto-filled.

Please review the details and click
"Save Interaction".
`);

      setFormData({

        hcp: data.hcp_name || "",

        interactionType: data.interaction_type || "",

        date: data.date || "",

        time: data.time || "",

        attendees: data.attendees || "",

        topics: data.topics_discussed || "",

        materials: data.materials_shared || "",

        samples: data.samples_distributed || "",

        sentiment: data.sentiment || "",

        outcome: data.outcomes || "",

        followUp: data.follow_up || "",

        summary: data.summary || "",

      });

    }

    catch (err) {

      console.log(err);

      alert("AI Server Error");

    }

    setLoading(false);

  };

  return (

<div className="flex bg-gray-100 min-h-screen">

<Sidebar />

<div className="ml-64 w-full">

<Navbar />

<div className="p-8">

<h1 className="text-4xl font-bold mb-8">

Log HCP Interaction

</h1>

<div className="grid grid-cols-3 gap-8">

{/* LEFT */}

<div className="col-span-2 bg-white p-8 rounded-xl shadow">

<form
onSubmit={handleSubmit}
className="space-y-5"
>

<input
className="w-full border rounded-lg p-3"
placeholder="HCP Name"
name="hcp"
value={formData.hcp}
onChange={handleChange}
/>

<input
className="w-full border rounded-lg p-3"
placeholder="Interaction Type"
name="interactionType"
value={formData.interactionType}
onChange={handleChange}
/>

<div className="grid grid-cols-2 gap-4">

<input
type="date"
className="border rounded-lg p-3"
name="date"
value={formData.date}
onChange={handleChange}
/>

<input
type="time"
className="border rounded-lg p-3"
name="time"
value={formData.time}
onChange={handleChange}
/>

</div>

<input
className="w-full border rounded-lg p-3"
placeholder="Attendees"
name="attendees"
value={formData.attendees}
onChange={handleChange}
/>

<textarea
rows="2"
className="w-full border rounded-lg p-3"
placeholder="Topics Discussed"
name="topics"
value={formData.topics}
onChange={handleChange}
/>

<input
className="w-full border rounded-lg p-3"
placeholder="Materials Shared"
name="materials"
value={formData.materials}
onChange={handleChange}
/>

<input
className="w-full border rounded-lg p-3"
placeholder="Samples Distributed"
name="samples"
value={formData.samples}
onChange={handleChange}
/>

<input
className="w-full border rounded-lg p-3"
placeholder="Sentiment"
name="sentiment"
value={formData.sentiment}
onChange={handleChange}
/>

<textarea
rows="2"
className="w-full border rounded-lg p-3"
placeholder="Outcome"
name="outcome"
value={formData.outcome}
onChange={handleChange}
/>

<textarea
rows="2"
className="w-full border rounded-lg p-3"
placeholder="Follow Up"
name="followUp"
value={formData.followUp}
onChange={handleChange}
/>

<textarea
rows="3"
className="w-full border rounded-lg p-3"
placeholder="Summary"
name="summary"
value={formData.summary}
onChange={handleChange}
/>

<button
className="w-full bg-blue-700 hover:bg-blue-800 text-white p-3 rounded-lg"
>

Save Interaction

</button>

</form>

</div>

{/* RIGHT */}

<div className="bg-white rounded-xl shadow p-6">

<h2 className="text-3xl font-bold mb-4">

🤖 AI Assistant

</h2>

<div className="border rounded-lg bg-gray-50 h-72 p-4 overflow-auto">

<p className="text-gray-700 whitespace-pre-wrap">

{aiMessage || "Ask AI to generate interaction details..."}

</p>

</div>

<textarea
rows="8"
className="w-full mt-5 border rounded-lg p-3"
placeholder={`Example:

Met Dr. Priya Sharma today.

Discussed OncoBoost.

Shared Product Brochure.

Doctor showed positive interest.

Follow-up after 2 weeks.`}
value={message}
onChange={(e)=>setMessage(e.target.value)}
/>

<button
onClick={sendToAI}
disabled={loading}
className="w-full mt-5 bg-green-600 hover:bg-green-700 text-white p-3 rounded-lg"
>

{loading ? "Generating..." : "Send to AI"}

</button>

</div>

</div>

</div>

</div>

</div>

  );

}