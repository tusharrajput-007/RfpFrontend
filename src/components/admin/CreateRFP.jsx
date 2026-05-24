import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import Sidebar from "../Sidebar";
import axiosInstance from "../../api/axiosInstance";

const CreateRFP = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const [vendors, setVendors] = useState([]);
  const [formData, setFormData] = useState({
    item_name: "",
    item_description: "",
    rfp_no: "",
    quantity: "",
    last_date: "",
    minimum_price: "",
    maximum_price: "",
    vendors: [],
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchVendors();
  }, []);

  const fetchVendors = async () => {
    try {
      const res = await axiosInstance.get(`/vendorlist/${categoryId}`);
      if (res.data.response === "success") {
        setVendors(res.data.data || []);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleVendorChange = (e) => {
    const selected = Array.from(e.target.selectedOptions, (opt) => opt.value);
    setFormData({ ...formData, vendors: selected });
  };

  const validate = () => {
    if (!formData.item_name) return "Item name is required";
    if (!formData.item_description) return "Item description is required";
    if (!formData.rfp_no) return "RFP number is required";
    if (!formData.quantity) return "Quantity is required";
    if (!formData.last_date) return "Last date is required";
    if (!formData.minimum_price) return "Minimum price is required";
    if (!formData.maximum_price) return "Maximum price is required";
    if (formData.vendors.length === 0)
      return "Please select at least one vendor";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);

    try {
      const res = await axiosInstance.post("/rfp/createrfp", {
        item_name: formData.item_name,
        item_description: formData.item_description,
        rfp_no: formData.rfp_no,
        quantity: parseInt(formData.quantity),
        last_date: formData.last_date,
        minimum_price: parseFloat(formData.minimum_price),
        maximum_price: parseFloat(formData.maximum_price),
        categories: [parseInt(categoryId)],
        vendors: formData.vendors.map((id) => parseInt(id)),
      });

      if (res.data.response === "success") {
        navigate("/admin/rfp");
      } else {
        setError(res.data.message || "Something went wrong");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id="layout-wrapper">
      <Navbar />
      <Sidebar />
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="row">
              <div className="col-12">
                <div className="page-title-box d-flex align-items-center justify-content-between">
                  <h4 className="mb-0 font-size-18">RFP Create</h4>
                  <div className="page-title-right">
                    <ol className="breadcrumb m-0">
                      <li className="breadcrumb-item">Home</li>
                      <li className="breadcrumb-item">
                        <a href="#" onClick={() => navigate("/admin/rfp")}>
                          RFP
                        </a>
                      </li>
                      <li className="breadcrumb-item active">RFP Create</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-lg-12">
                <div className="card">
                  <div className="card-body">
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={handleSubmit}>
                      <div className="row">
                        <div className="col-lg-6">
                          <div className="form-group">
                            <label>Item Name*</label>
                            <input
                              type="text"
                              className="form-control"
                              name="item_name"
                              value={formData.item_name}
                              onChange={handleChange}
                              placeholder="Enter Item Name"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group">
                            <label>Item Description*</label>
                            <input
                              type="text"
                              className="form-control"
                              name="item_description"
                              value={formData.item_description}
                              onChange={handleChange}
                              placeholder="Enter Item Description"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group">
                            <label>RFP No*</label>
                            <input
                              type="text"
                              className="form-control"
                              name="rfp_no"
                              value={formData.rfp_no}
                              onChange={handleChange}
                              placeholder="Enter RFP No"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group">
                            <label>Quantity*</label>
                            <input
                              type="number"
                              className="form-control"
                              name="quantity"
                              value={formData.quantity}
                              onChange={handleChange}
                              placeholder="Enter Quantity"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group">
                            <label>Last Date*</label>
                            <input
                              type="datetime-local"
                              className="form-control"
                              name="last_date"
                              value={formData.last_date}
                              onChange={handleChange}
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group">
                            <label>Minimum Price*</label>
                            <input
                              type="number"
                              className="form-control"
                              name="minimum_price"
                              value={formData.minimum_price}
                              onChange={handleChange}
                              placeholder="Enter Minimum Price"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group">
                            <label>Maximum Price*</label>
                            <input
                              type="number"
                              className="form-control"
                              name="maximum_price"
                              value={formData.maximum_price}
                              onChange={handleChange}
                              placeholder="Enter Maximum Price"
                            />
                          </div>
                        </div>
                        <div className="col-lg-6">
                          <div className="form-group">
                            <label>
                              Vendors* (hold Ctrl to select multiple)
                            </label>
                            <select
                              className="form-control"
                              multiple
                              onChange={handleVendorChange}
                            >
                              {vendors.length === 0 && (
                                <option disabled>
                                  No vendors found for this category
                                </option>
                              )}
                              {vendors.map((vendor) => (
                                <option
                                  key={vendor.user_id}
                                  value={vendor.user_id}
                                >
                                  {vendor.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-lg-12 text-right">
                          <button
                            type="submit"
                            className="btn btn-primary mr-2"
                            disabled={submitting}
                          >
                            {submitting ? "Submitting..." : "Submit"}
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => navigate("/admin/rfp")}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <footer className="footer">
          <div className="container-fluid">
            <div className="row">
              <div className="col-sm-6">2022 © Copyright.</div>
              <div className="col-sm-6">
                <div className="text-sm-right d-none d-sm-block">
                  Support Email:
                  <a href="#" className="text-muted">
                    {" "}
                    support@velsof.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default CreateRFP;
