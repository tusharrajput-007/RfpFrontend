import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "../Navbar";
import Sidebar from "../Sidebar";
import Pagination from "../Pagination";
import axiosInstance from "../../api/axiosInstance";

const ITEMS_PER_PAGE = 10;

const RFPList = () => {
  const [rfps, setRfps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    fetchRFPs();
  }, [currentPage]);

  const fetchRFPs = async () => {
    try {
      setLoading(true);
      const res = await axiosInstance.get(`/rfp/vendor/${user.user_id}`, {
        params: { page: currentPage, limit: ITEMS_PER_PAGE },
      });
      if (res.data.response === "success") {
        setRfps(res.data.data);
        setTotalPages(res.data.totalPages);
      } else {
        setError(res.data.message || "No RFPs found");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch RFPs");
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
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
                  <h4 className="mb-0 font-size-18">RFP List</h4>
                  <div className="page-title-right">
                    <ol className="breadcrumb m-0">
                      <li className="breadcrumb-item">Home</li>
                      <li className="breadcrumb-item active">RFP List</li>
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
                        <div className="col-lg-3">
                          <h4 className="card-title">RFP</h4>
                        </div>
                      </div>
                    </div>

                    {loading && <p>Loading...</p>}
                    {error && <div className="alert alert-danger">{error}</div>}

                    <div className="table-responsive">
                      <table className="table mb-0">
                        <thead>
                          <tr>
                            <th>RFP No.</th>
                            <th>RFP Title</th>
                            <th>RFP Last Date</th>
                            <th>Min Amount</th>
                            <th>Max Amount</th>
                            <th>Status</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {!loading && rfps.length === 0 && (
                            <tr>
                              <td colSpan="7" className="text-center">
                                No RFPs found
                              </td>
                            </tr>
                          )}
                          {rfps.map((rfp) => (
                            <tr key={rfp.rfp_id}>
                              <td>{rfp.rfp_no}</td>
                              <td>{rfp.item_name}</td>
                              <td>{rfp.last_date}</td>
                              <td>{rfp.minimum_price}</td>
                              <td>{rfp.maximum_price}</td>
                              <td>
                                {rfp.status === "open" ? (
                                  <span className="badge badge-pill badge-success">
                                    Open
                                  </span>
                                ) : (
                                  <span className="badge badge-pill badge-danger">
                                    Closed
                                  </span>
                                )}
                              </td>
                              <td>
                                {rfp.status === "open" && !rfp.item_price && (
                                  <button
                                    className="btn btn-sm btn-primary"
                                    onClick={() =>
                                      navigate(
                                        `/vendor/rfp/apply/${rfp.rfp_id}`,
                                      )
                                    }
                                  >
                                    Apply
                                  </button>
                                )}
                                {rfp.item_price && (
                                  <button
                                    className="btn btn-sm btn-info"
                                    onClick={() =>
                                      navigate(
                                        `/vendor/rfp/apply/${rfp.rfp_id}`,
                                        {
                                          state: {
                                            item_price: rfp.item_price,
                                            total_cost: rfp.total_cost,
                                            viewOnly: true,
                                          },
                                        },
                                      )
                                    }
                                  >
                                    View Quote
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={handlePageChange}
                    />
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

export default RFPList;
