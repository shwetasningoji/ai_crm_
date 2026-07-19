import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import HCPList from "./pages/HCPList";
import AddHCP from "./pages/AddHCP";
import EditHCP from "./pages/EditHCP";
import LogInteraction from "./pages/LogInteraction";
import EditInteraction from "./pages/EditInteraction";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/hcp" element={<HCPList />} />

        <Route path="/add-hcp" element={<AddHCP />} />

        <Route path="/edit-hcp/:id" element={<EditHCP />} />

        <Route path="/log-interaction" element={<LogInteraction />} />

        <Route
          path="/edit-interaction"
          element={<EditInteraction />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;