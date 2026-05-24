import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

const RegisterVendor = () => {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
    confirmPassword: "",
    revenue: "",
    no_of_employees: "",
    gst_no: "",
    pancard_no: "",
    mobile: "",
    category: [],
  });

  const [categories, setCategories] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axiosInstance.get("/categories/all");
        if (res.data.response === "success") {
          setCategories(res.data.data);
        }
      } catch (err) {
        console.log(err);
      }
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCategoryChange = (e) => {
    const selected = Array.from(e.target.selectedOptions, (opt) => opt.value);
    setFormData({ ...formData, category: selected });
  };

  const validate = () => {
    if (!formData.firstname) return "First name is required";
    if (!formData.lastname) return "Last name is required";
    if (!formData.email) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      return "Enter a valid email";
    if (!formData.password) return "Password is required";
    if (!formData.confirmPassword) return "Confirm password is required";
    if (formData.password !== formData.confirmPassword)
      return "Passwords do not match";
    if (!formData.revenue) return "Revenue is required";
    if (!formData.no_of_employees) return "Number of employees is required";
    if (!formData.gst_no) return "GST number is required";
    if (
      !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(
        formData.gst_no,
      )
    )
      return "Enter a valid GST number";
    if (!formData.pancard_no) return "PAN number is required";
    if (!/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.pancard_no))
      return "Enter a valid PAN number e.g. ABCTY1234D";
    if (!formData.mobile) return "Mobile number is required";
    if (!/^[0-9]{10}$/.test(formData.mobile))
      return "Enter a valid 10 digit mobile number";
    if (formData.category.length === 0)
      return "Please select at least one category";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      const res = await axiosInstance.post("/registervendor", {
        firstname: formData.firstname,
        lastname: formData.lastname,
        email: formData.email,
        password: formData.password,
        revenue: formData.revenue,
        no_of_employees: parseInt(formData.no_of_employees),
        gst_no: formData.gst_no,
        pancard_no: formData.pancard_no,
        mobile: formData.mobile,
        categories: formData.category.map((id) => parseInt(id)),
      });

      if (res.data.response === "success") {
        setSuccess("Registered successfully! Please wait for admin approval.");
        setFormData({
          firstname: "",
          lastname: "",
          email: "",
          password: "",
          confirmPassword: "",
          revenue: "",
          no_of_employees: "",
          gst_no: "",
          pancard_no: "",
          mobile: "",
          category: [],
        });
      } else {
        setError(res.data.message || "Registration failed");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="account-pages my-5 pt-sm-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-12 col-lg-6 col-xl-8">
            <div className="card overflow-hidden">
              <div className="bg-soft-primary">
                <div className="row">
                  <div className="col-12">
                    <div className="text-primary p-4">
                      <h5 className="text-primary">Welcome to RFP System!</h5>
                      <p>Register as Vendor</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="card-body pt-0">
                <div className="p-4">
                  <form className="form-horizontal" onSubmit={handleSubmit}>
                    {error && <div className="alert alert-danger">{error}</div>}
                    {success && (
                      <div className="alert alert-success">
                        {success}
                        <div className="mt-2">
                          <Link to="/login">Click here to Login</Link>
                        </div>
                      </div>
                    )}

                    <div className="row">
                      <div className="col-md-12 col-lg-6 col-xl-6">
                        <div className="form-group">
                          <label>First name*</label>
                          <input
                            type="text"
                            className="form-control"
                            name="firstname"
                            placeholder="Enter Firstname"
                            value={formData.firstname}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-md-12 col-lg-6 col-xl-6">
                        <div className="form-group">
                          <label>Last Name*</label>
                          <input
                            type="text"
                            className="form-control"
                            name="lastname"
                            placeholder="Enter Lastname"
                            value={formData.lastname}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-md-12">
                        <div className="form-group">
                          <label>Email*</label>
                          <input
                            type="text"
                            className="form-control"
                            name="email"
                            placeholder="Enter Email"
                            value={formData.email}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-md-12 col-lg-6 col-xl-6">
                        <div className="form-group">
                          <label>Password*</label>
                          <input
                            type="password"
                            className="form-control"
                            name="password"
                            placeholder="Enter Password"
                            value={formData.password}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-md-12 col-lg-6 col-xl-6">
                        <div className="form-group">
                          <label>Confirm Password*</label>
                          <input
                            type="password"
                            className="form-control"
                            name="confirmPassword"
                            placeholder="Enter Confirm Password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-md-12 col-lg-6 col-xl-6">
                        <div className="form-group">
                          <label>Revenue (Last 3 Years in Lacks)*</label>
                          <input
                            type="text"
                            className="form-control"
                            name="revenue"
                            placeholder="Enter Revenue e.g. 1000,2000,3000"
                            value={formData.revenue}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-md-12 col-lg-6 col-xl-6">
                        <div className="form-group">
                          <label>No of Employees*</label>
                          <input
                            type="text"
                            className="form-control"
                            name="no_of_employees"
                            placeholder="No of Employees"
                            value={formData.no_of_employees}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-md-12 col-lg-6 col-xl-6">
                        <div className="form-group">
                          <label>GST No*</label>
                          <input
                            type="text"
                            className="form-control"
                            name="gst_no"
                            placeholder="Enter GST No"
                            value={formData.gst_no}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-md-12 col-lg-6 col-xl-6">
                        <div className="form-group">
                          <label>PAN No*</label>
                          <input
                            type="text"
                            className="form-control"
                            name="pancard_no"
                            placeholder="Enter PAN No"
                            value={formData.pancard_no}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-md-12 col-lg-6 col-xl-6">
                        <div className="form-group">
                          <label>Phone No*</label>
                          <input
                            type="text"
                            className="form-control"
                            name="mobile"
                            placeholder="Enter Phone No"
                            value={formData.mobile}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="col-md-12 col-lg-6 col-xl-6">
                        <div className="form-group">
                          <label>Categories*</label>
                          <select
                            className="form-control"
                            multiple
                            name="category"
                            onChange={handleCategoryChange}
                          >
                            {categories.map((cat) => (
                              <option key={cat.id} value={cat.id}>
                                {cat.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div className="col-12 p-2 mt-3">
                        <button
                          className="btn btn-primary btn-block waves-effect waves-light"
                          type="submit"
                          disabled={loading}
                        >
                          {loading ? "Registering..." : "Register"}
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            <div className="mt-5 text-center">
              <p>
                © Copyright <i className="mdi mdi-heart text-danger"></i> RFP
                System
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterVendor;
