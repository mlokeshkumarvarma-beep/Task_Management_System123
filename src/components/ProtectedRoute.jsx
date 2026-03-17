import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

  // Get user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));

  // If not logged in → redirect to login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If logged in → allow access
  return children;
}

export default ProtectedRoute;