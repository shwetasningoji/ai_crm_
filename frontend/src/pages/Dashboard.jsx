import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [stats, setStats] = useState({
    hcps: 0,
    interactions: 0,
    followups: 0,
    meetings: 0,
    recentInteractions: [],
  });

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/dashboard");
      const data = await res.json();

      setStats({
        hcps: data.total_hcps,
        interactions: data.total_interactions,
        followups: data.pending_followups,
        meetings: data.today_meetings,
        recentInteractions: data.recent_interactions || [],
      });
    } catch (err) {
      console.log(err);
    }
  };

  const Card = ({ title, value }) => (
    <div className="bg-white rounded-xl shadow p-6">
      <h3 className="text-gray-500 text-lg">{title}</h3>
      <p className="text-4xl font-bold text-blue-700 mt-3">{value}</p>
    </div>
  );

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 w-full min-h-screen bg-gray-100">

        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl font-bold mb-8">
            AI CRM Dashboard
          </h1>

          <div className="grid grid-cols-4 gap-6">

            <Card
              title="Total HCPs"
              value={stats.hcps}
            />

            <Card
              title="Interactions"
              value={stats.interactions}
            />

            <Card
              title="Pending Follow-ups"
              value={stats.followups}
            />

            <Card
              title="Today's Meetings"
              value={stats.meetings}
            />

          </div>

          <div className="bg-white rounded-xl shadow mt-10 p-6">

            <h2 className="text-2xl font-bold mb-5">
              Recent Interactions
            </h2>

            <table className="w-full">

              <thead className="bg-gray-100">

                <tr>

                  <th className="p-3 text-left">HCP</th>

                  <th className="p-3 text-left">
                    Interaction Type
                  </th>

                  <th className="p-3 text-left">
                    Topics Discussed
                  </th>

                </tr>

              </thead>

              <tbody>

                {stats.recentInteractions.length === 0 ? (

                  <tr>

                    <td
                      colSpan="3"
                      className="text-center p-5"
                    >
                      No interactions found
                    </td>

                  </tr>

                ) : (

                  stats.recentInteractions.map((item) => (

                    <tr
                      key={item.id}
                      className="border-b"
                    >

                      <td className="p-3">
                        {item.hcp}
                      </td>

                      <td className="p-3">
                        {item.interaction_type}
                      </td>

                      <td className="p-3">
                        {item.topics_discussed}
                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}