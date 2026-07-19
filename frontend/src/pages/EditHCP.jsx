import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function EditHCP() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState({
    name: "",
    specialization: "",
    hospital: "",
  });

  useEffect(() => {
    fetchDoctor();
  }, []);

  const fetchDoctor = async () => {
    try {
      const res = await axios.get("http://127.0.0.1:8000/hcps");

      const selected = res.data.find(
        (d) => d.id === parseInt(id)
      );

      if (selected) {
        setDoctor(selected);
      }

    } catch (err) {
      console.log(err);
    }
  };

  const updateDoctor = async () => {
    try {

      await axios.put(
        `http://127.0.0.1:8000/hcps/${id}`,
        doctor
      );

      alert("HCP Updated Successfully");

      navigate("/hcp");

    } catch (err) {

      console.log(err);

      alert("Update Failed");

    }
  };

  return (
    <div className="flex">

      <Sidebar />

      <div className="ml-64 w-full min-h-screen bg-gray-100">

        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl font-bold mb-8">
            Edit Healthcare Professional
          </h1>

          <div className="bg-white rounded-xl shadow p-8 max-w-xl">

            <label className="font-semibold">
              Doctor Name
            </label>

            <input
              className="border w-full p-3 rounded mt-2 mb-5"
              value={doctor.name}
              onChange={(e) =>
                setDoctor({
                  ...doctor,
                  name: e.target.value,
                })
              }
            />

            <label className="font-semibold">
              Specialization
            </label>

            <input
              className="border w-full p-3 rounded mt-2 mb-5"
              value={doctor.specialization}
              onChange={(e) =>
                setDoctor({
                  ...doctor,
                  specialization: e.target.value,
                })
              }
            />

            <label className="font-semibold">
              Hospital
            </label>

            <input
              className="border w-full p-3 rounded mt-2 mb-8"
              value={doctor.hospital}
              onChange={(e) =>
                setDoctor({
                  ...doctor,
                  hospital: e.target.value,
                })
              }
            />

            <button
              onClick={updateDoctor}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
            >
              Update HCP
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}