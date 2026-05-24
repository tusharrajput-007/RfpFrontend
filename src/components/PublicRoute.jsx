import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const { user, token } = useSelector((state) => state.auth);

  if (token && user) {
    return (
      <Navigate
        to={user.type === "admin" ? "/admin/dashboard" : "/vendor/dashboard"}
      />
    );
  }

  return children;
};

export default PublicRoute;
