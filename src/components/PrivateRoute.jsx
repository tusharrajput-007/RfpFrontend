import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children, allowedRole }) => {
  const { user, token } = useSelector((state) => state.auth);

  if (!token || !user) {
    return <Navigate to="/login" />;
  }

  if (allowedRole && user.type !== allowedRole) {
    return (
      <Navigate
        to={user.type === "admin" ? "/admin/dashboard" : "/vendor/dashboard"}
      />
    );
  }

  return children;
};

export default PrivateRoute;
