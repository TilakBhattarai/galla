import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Customers from "./pages/Customers";

import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

function App() {
  return (
    <Routes>

      {/* Only logged-out users */}
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      {/* Only logged-in users */}
      <Route element={<ProtectedRoute />}>
        <Route path="/customers" element={<Customers />} />
      </Route>

    </Routes>
  );
}

export default App;