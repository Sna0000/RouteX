
import { Routes, Route, Link, Navigate } from "react-router-dom";
import Home from "./Components/Home/home";
import About from "./Components/About/about";
import Login from "./Auth/Login/login";
import Signup from "./Auth/Signup/signup";
import ForgotPassword from "./Auth/ForgotPassword/forgotpassword";
import Dashboard from "./Components/Dashboard/dashboard";

function ProtectedRoute({ children }) {
  const role = localStorage.getItem("userRole");
  if (!role) return <Navigate to="/login" replace />;
  return children;
}

function NotFound() {
  return (
    <div className="not-found-page">
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Go to Home</Link>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About standalone />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/tracking" element={<ProtectedRoute><Dashboard page="tracking" /></ProtectedRoute>} />
      <Route path="/bus-details" element={<ProtectedRoute><Dashboard page="bus" /></ProtectedRoute>} />
      <Route path="/schedule" element={<ProtectedRoute><Dashboard page="schedule" /></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><Dashboard page="notifications" /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Dashboard page="profile" /></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
