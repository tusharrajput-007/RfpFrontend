import { Routes, Route, Navigate } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./components/Login";
import RegisterVendor from "./components/RegisterVendor";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import AdminDashboard from "./components/admin/Dashboard";
import Categories from "./components/admin/Categories";
import Vendors from "./components/admin/Vendors";
import AdminRFPList from "./components/admin/RFPList";
import RFPQuotes from "./components/admin/RFPQuotes";
import VendorDashboard from "./components/vendor/Dashboard";
import VendorRFPList from "./components/vendor/RFPList";
import AdminList from "./components/admin/AdminList";
import AddRFP from "./components/admin/AddRFP";
import CreateRFP from "./components/admin/CreateRFP";
import ApplyRFP from "./components/vendor/ApplyRFP";
import RegisterAdmin from "./components/RegisterAdmin";
import PublicRoute from "./components/PublicRoute";

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <RegisterVendor />
          </PublicRoute>
        }
      />
      <Route
        path="/register-admin"
        element={
          <PublicRoute>
            <RegisterAdmin />
          </PublicRoute>
        }
      />
      <Route
        path="/forgot-password"
        element={
          <PublicRoute>
            <ForgotPassword />
          </PublicRoute>
        }
      />
      <Route
        path="/reset-password"
        element={
          <PublicRoute>
            <ResetPassword />
          </PublicRoute>
        }
      />

      {/* Admin Routes */}
      <Route
        path="/admin/dashboard"
        element={
          <PrivateRoute allowedRole="admin">
            <AdminDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/categories"
        element={
          <PrivateRoute allowedRole="admin">
            <Categories />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/vendors"
        element={
          <PrivateRoute allowedRole="admin">
            <Vendors />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/rfp"
        element={
          <PrivateRoute allowedRole="admin">
            <AdminRFPList />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/rfp/quotes/:rfpId"
        element={
          <PrivateRoute allowedRole="admin">
            <RFPQuotes />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <PrivateRoute allowedRole="admin">
            <AdminList />
          </PrivateRoute>
        }
      />

      <Route
        path="/admin/rfp/add"
        element={
          <PrivateRoute allowedRole="admin">
            <AddRFP />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/rfp/create/:categoryId"
        element={
          <PrivateRoute allowedRole="admin">
            <CreateRFP />
          </PrivateRoute>
        }
      />

      {/* Vendor Routes */}
      <Route
        path="/vendor/dashboard"
        element={
          <PrivateRoute allowedRole="vendor">
            <VendorDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/vendor/rfp"
        element={
          <PrivateRoute allowedRole="vendor">
            <VendorRFPList />
          </PrivateRoute>
        }
      />
      <Route
        path="/vendor/rfp/apply/:rfpId"
        element={
          <PrivateRoute allowedRole="vendor">
            <ApplyRFP />
          </PrivateRoute>
        }
      />

      {/* Default */}
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

export default App;
