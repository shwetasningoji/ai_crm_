import { useNavigate } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";

function Login() {
    const navigate = useNavigate();

const handleLogin = () => {
  navigate("/dashboard");
};
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-700 via-blue-500 to-cyan-400 flex items-center justify-center">

      <div className="bg-white shadow-2xl rounded-3xl p-10 w-[420px]">

        <div className="flex justify-center mb-6">
          <FaUserCircle className="text-7xl text-blue-600" />
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-800">
          AI CRM HCP
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Welcome Back
        </p>

        <div className="mb-5">
          <label className="font-medium">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter Email"
            className="w-full mt-2 border rounded-lg p-3"
          />
        </div>

        <div className="mb-6">
          <label className="font-medium">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter Password"
            className="w-full mt-2 border rounded-lg p-3"
          />
        </div>

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-xl font-bold transition"
        >
          Login
        </button>

      </div>

    </div>
  );
}

export default Login;