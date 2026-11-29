import { useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import SessionStatus from "./components/SessionStatus";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Reports from "./pages/Reports";

import { checkSession, logoutUser } from "./utils/auth";

function App() {
  const navigate = useNavigate();

  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState("");

  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    checkSession()
      .then(setAuthenticated)
      .catch((err) => setError(err.message))
      .finally(() => setChecking(false));
  }, []);

  const handleLogin = () => {
    setAuthenticated(true);
    navigate("/", { replace: true });
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
      setAuthenticated(false);
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  if (checking || error) {
    return <SessionStatus error={error} />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {authenticated && <Navbar onLogout={handleLogout} />}

      <Routes>
        {authenticated ? (
          <>
            <Route path="/" element={<Home />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        ) : (
          <>
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </>
        )}
      </Routes>
    </div>
  );
}

export default App;