import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="vertical-menu">
      <div data-simplebar className="h-100">
        <div id="sidebar-menu">
          <ul className="metismenu list-unstyled" id="side-menu">
            {user?.type === "admin" ? (
              <>
                <li>
                  <Link to="/admin/dashboard" className="waves-effect">
                    <i className="mdi mdi-file-document-box-outline"></i>
                    <span>Dashboard</span>
                  </Link>
                </li>
                <li>
                  <Link to="/admin/vendors" className="waves-effect">
                    <i className="mdi mdi-receipt"></i>
                    <span>Vendors</span>
                  </Link>
                </li>
                <li>
                  <Link to="/admin/rfp" className="waves-effect">
                    <i className="mdi mdi-flip-vertical"></i>
                    <span>RFP Lists</span>
                  </Link>
                </li>
                <li>
                  <Link to="/admin/users" className="waves-effect">
                    <i className="mdi mdi-apps"></i>
                    <span>User Management</span>
                  </Link>
                </li>
                <li>
                  <Link to="/admin/categories" className="waves-effect">
                    <i className="mdi mdi-weather-night"></i>
                    <span>Categories</span>
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/vendor/dashboard" className="waves-effect">
                    <i className="mdi mdi-file-document-box-outline"></i>
                    <span>Dashboard</span>
                  </Link>
                </li>
                <li>
                  <Link to="/vendor/rfp" className="waves-effect">
                    <i className="mdi mdi-receipt"></i>
                    <span>RFP List</span>
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
