import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function HCPList() {
  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/hcps");
      setDoctors(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteDoctor = async (id) => {
    if (!window.confirm("Delete this HCP?")) return;

    try {
      await axios.delete(`http://127.0.0.1:8000/hcps/${id}`);
      fetchDoctors();
      alert("HCP Deleted Successfully");
    } catch (err) {
      console.log(err);
    }
  };

  const filteredDoctors = doctors.filter((doctor) =>
    doctor.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 w-full min-h-screen bg-gray-100">
        <Navbar />

        <div className="p-8">

          <div className="flex justify-between items-center mb-6">

            <div>
              <h1 className="text-3xl font-bold">
                Healthcare Professionals
              </h1>

              <p className="text-gray-500 mt-1">
                Total HCPs : {doctors.length}
              </p>
            </div>

            <input
              type="text"
              placeholder="Search Doctor..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border rounded-lg px-4 py-2 w-72"
            />

          </div>

          <div className="bg-white rounded-xl shadow overflow-hidden">

            <table className="w-full">

              <thead className="bg-blue-600 text-white">

                <tr>
                  <th className="p-4 text-left">Doctor</th>
                  <th className="p-4 text-left">Specialization</th>
                  <th className="p-4 text-left">Hospital</th>
                  <th className="p-4 text-center">Action</th>
                </tr>

              </thead>

              <tbody>

                {filteredDoctors.length === 0 ? (

                  <tr>
                    <td colSpan="4" className="text-center py-8">
                      No HCP Found
                    </td>
                  </tr>

                ) : (

                  filteredDoctors.map((doctor) => (

                    <tr
                      key={doctor.id}
                      className="border-b hover:bg-gray-50"
                    >

                      <td className="p-4">{doctor.name}</td>

                      <td className="p-4">
                        {doctor.specialization}
                      </td>

                      <td className="p-4">
                        {doctor.hospital}
                      </td>

                      <td className="p-4 text-center">

                        <button
                          onClick={() =>
                            navigate(`/edit-hcp/${doctor.id}`)
                          }
                          className="bg-blue-600 text-white px-4 py-2 rounded mr-2"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => deleteDoctor(doctor.id)}
                          className="bg-red-600 text-white px-4 py-2 rounded"
                        >
                          Delete
                        </button>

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