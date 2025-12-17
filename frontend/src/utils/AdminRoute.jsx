import { Navigate } from "react-router-dom";
import useAuthStore from "../context/useAuthStore";


export default function AdminRoute({ children }) {
  const { token, user } = useAuthStore();

  // If not logged in → send to login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // If logged in but not admin → redirect to home
  if (user?.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}
