import { Navigate } from "react-router-dom";
import { isTokenExpired } from "../utils/checkToken";

function PrivateRoute({ children, role }) {
  const token = localStorage.getItem("token");
  const userType = localStorage.getItem("user_type");

  if (!token || isTokenExpired(token)) {
    return <Navigate to="/" replace />;
  }

  if (role && role !== userType) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default PrivateRoute;
