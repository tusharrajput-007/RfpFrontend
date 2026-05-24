import { useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Navbar from "../Navbar";
import Sidebar from "../Sidebar";
import axiosInstance from "../../api/axiosInstance";

const ApplyRFP = () => {
  const { rfpId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const viewOnly = location.state?.viewOnly || false;

  const [formData, setFormData] = useState({
    item_price: location.state?.item_price || "",
    total_cost: location.state?.total_cost || "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!formData.item_price) return "Vendor price is required";
    if (!formData.total_cost) return "Total cost is required";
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
      const res = await axiosInstance.put(`/rfp/apply/${rfpId}`, {
        item_price: parseFloat(formData.item_price),
        total_cost: parseFloat(formData.total_cost),
      });

      if (res.data.response === "success") {
        navigate("/vendor/rfp");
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
                  <h4 className="mb-0 font-size-18">
                    {viewOnly ? "View Quote" : "Apply for RFP"}
                  </h4>
                  <div className="page-title-right">
                    <ol className="breadcrumb m-0">
                      <li className="breadcrumb-item">Home</li>
                      <li className="breadcrumb-item">
                        <a href="#" onClick={() => navigate("/vendor/rfp")}>
                          RFP
                        </a>
                      </li>
                      <li className="breadcrumb-item active">
                        {viewOnly ? "View Quote" : "Apply"}
                      </li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-lg-12">
                <div className="card">
                  <div className="card-body">
                    {viewOnly && (
                      <div className="alert alert-info">
                        You have already submitted a quote for this RFP.
                      </div>
                    )}

                    {error && <div className="alert alert-danger">{error}</div>}

                    <form onSubmit={handleSubmit}>
                      <div className="row">
                        <div className="col-lg-6 col-md-6">
                          <div className="form-group">
                            <label>Vendor Price*</label>
                            <input
                              type="number"
                              className="form-control"
                              name="item_price"
                              value={formData.item_price}
                              onChange={handleChange}
                              placeholder="Enter Vendor Price"
                              disabled={viewOnly}
                            />
                          </div>
                        </div>
                        <div className="col-lg-6 col-md-6">
                          <div className="form-group">
                            <label>Total Cost*</label>
                            <input
                              type="number"
                              className="form-control"
                              name="total_cost"
                              value={formData.total_cost}
                              onChange={handleChange}
                              placeholder="Enter Total Cost"
                              disabled={viewOnly}
                            />
                          </div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-lg-12 text-right mt-3">
                          {!viewOnly && (
                            <button
                              type="submit"
                              className="btn btn-primary mr-2"
                              disabled={submitting}
                            >
                              {submitting ? "Submitting..." : "Submit"}
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => navigate("/vendor/rfp")}
                          >
                            Back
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

export default ApplyRFP;
