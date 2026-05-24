import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "../Navbar";
import Sidebar from "../Sidebar";
import axiosInstance from "../../api/axiosInstance";

const RFPQuotes = () => {
  const { rfpId } = useParams();
  const navigate = useNavigate();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchQuotes();
  }, []);

  const fetchQuotes = async () => {
    try {
      const res = await axiosInstance.get(`/rfp/quotes/${rfpId}`);
      if (res.data.response === "success") {
        setQuotes(res.data.data);
      } else {
        setError(res.data.message || "No quotes found");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch quotes");
    } finally {
      setLoading(false);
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
                  <h4 className="mb-0 font-size-18">RFP Quotes</h4>
                  <div className="page-title-right">
                    <ol className="breadcrumb m-0">
                      <li className="breadcrumb-item">Home</li>
                      <li className="breadcrumb-item">
                        <a href="#" onClick={() => navigate("/admin/rfp")}>
                          RFP List
                        </a>
                      </li>
                      <li className="breadcrumb-item active">Quotes</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-lg-12">
                <div className="card">
                  <div className="card-body">
                    <div className="TableHeader">
                      <div className="row">
                        <div className="col-lg-6">
                          <h4 className="card-title">RFP Quotes</h4>
                        </div>
                        <div className="col-lg-6 text-right">
                          <button
                            className="btn btn-sm btn-secondary"
                            onClick={() => navigate("/admin/rfp")}
                          >
                            Back to RFP List
                          </button>
                        </div>
                      </div>
                    </div>

                    {loading && <p>Loading...</p>}
                    {error && <div className="alert alert-danger">{error}</div>}

                    <div className="table-responsive">
                      <table className="table mb-0">
                        <thead>
                          <tr>
                            <th>S. No.</th>
                            <th>Vendor Name</th>
                            <th>Email</th>
                            <th>Mobile</th>
                            <th>Item Price</th>
                            <th>Total Cost</th>
                          </tr>
                        </thead>
                        <tbody>
                          {!loading && quotes.length === 0 && (
                            <tr>
                              <td colSpan="6" className="text-center">
                                No quotes found
                              </td>
                            </tr>
                          )}
                          {quotes.map((quote, index) => (
                            <tr key={quote.vendor_id}>
                              <td>{index + 1}</td>
                              <td>{quote.name}</td>
                              <td>{quote.email}</td>
                              <td>{quote.mobile}</td>
                              <td>{quote.item_price}</td>
                              <td>{quote.total_cost}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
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

export default RFPQuotes;
