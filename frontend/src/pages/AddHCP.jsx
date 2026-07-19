import { useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function AddHCP() {
  const [doctor, setDoctor] = useState({
    name: "",
    specialization: "",
    hospital: "",
  });

  const handleChange = (e) => {
    setDoctor({
      ...doctor,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://127.0.0.1:8000/hcps", doctor);

      alert("Doctor Added Successfully!");

      setDoctor({
        name: "",
        specialization: "",
        hospital: "",
      });

    } catch (error) {
      console.error(error);
      alert("Failed to Add Doctor");
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 w-full bg-gray-100 min-h-screen">
        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl font-bold mb-6">
            Add New HCP
          </h1>

          <form
            onSubmit={handleSubmit}
            className="bg-white shadow-lg rounded-xl p-8 space-y-5"
          >

            <input
              type="text"
              name="name"
              placeholder="Doctor Name"
              value={doctor.name}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />

            <input
              type="text"
              name="specialization"
              placeholder="Specialization"
              value={doctor.specialization}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />

            <input
              type="text"
              name="hospital"
              placeholder="Hospital"
              value={doctor.hospital}
              onChange={handleChange}
              className="w-full border p-3 rounded-lg"
            />

            <button
              className="bg-blue-700 text-white px-6 py-3 rounded-lg"
            >
              Add Doctor
            </button>

          </form>

        </div>
      </div>
    </div>
  );
}