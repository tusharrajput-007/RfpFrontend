import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../store/authSlice";

const Navbar = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <header id="page-topbar">
      <div className="navbar-header">
        <div className="d-flex">
          <div className="navbar-brand-box">
            <a href="#" className="logo logo-light">
              <span className="logo-sm">
                <img
                  src="/assets/images/velocity_logo.png"
                  alt=""
                  height="40"
                />
              </span>
              <span className="logo-lg">
                <img
                  src="/assets/images/velocity_logo.png"
                  alt=""
                  height="40"
                />
              </span>
            </a>
          </div>
        </div>
        <div className="d-flex pr-2">
          <div className="dropdown d-inline-block">
            <span className="d-none d-xl-inline-block ml-1">
              Welcome {user?.name}
            </span>
            &nbsp;&nbsp;
            <a href="#" onClick={handleLogout}>
              Logout
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
