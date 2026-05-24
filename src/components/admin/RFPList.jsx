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
  const [closingId, setClosingId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    fetchRFPs(1, "", "");
  }, []);

  const fetchRFPs = async (
    pageNum = currentPage,
    searchVal = search,
    statusVal = status,
  ) => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/rfp/getallrfps", {
        params: {
          page: pageNum,
          limit: ITEMS_PER_PAGE,
          item_name: searchVal,
          status: statusVal,
        },
      });
      if (res.data.response === "success") {
        setRfps(res.data.data);
        setTotalPages(res.data.totalPages);
      }
    } catch (err) {
      setError("Failed to fetch RFPs");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = () => {
    setCurrentPage(1);
    fetchRFPs(1, search, status);
  };

  const handleReset = () => {
    setSearch("");
    setStatus("");
    setCurrentPage(1);
    fetchRFPs(1, "", "");
  };

  const handleCloseRFP = async (rfpId) => {
    setClosingId(rfpId);
    try {
      const res = await axiosInstance.put(`/rfp/closerfp/${rfpId}`);
      if (res.data.response === "success") {
        fetchRFPs(currentPage, search, status);
      }
    } catch (err) {
      console.log(err.response?.data?.message || err);
    } finally {
      setClosingId(null);
    }
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    fetchRFPs(page, search, status);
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
                    <h5 className="card-title mb-4">Filter</h5>
                    <div className="row">
                      <div className="col-lg-4 col-md-4">
                        <div className="input-group mb-2 mr-sm-3">
                          <div className="input-group-prepend">
                            <div className="input-group-text">
                              <i className="mdi mdi-magnify"></i>
                            </div>
                          </div>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Search RFP Title"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                          />
                        </div>
                      </div>
                      <div className="col-lg-4 col-md-4">
                        <select
                          className="form-control"
                          value={status}
                          onChange={(e) => setStatus(e.target.value)}
                        >
                          <option value="">Select Status</option>
                          <option value="open">open</option>
                          <option value="closed">closed</option>
                        </select>
                      </div>
                      <div className="col-lg-4 col-md-4 text-right">
                        <button
                          className="btn btn-primary mb-2"
                          onClick={handleSubmit}
                        >
                          Submit
                        </button>
                        <button
                          className="btn btn-secondary ml-2 mb-2"
                          onClick={handleReset}
                        >
                          Reset
                        </button>
                      </div>
                    </div>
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
                        <div className="col-lg-9 text-right">
                          <button
                            className="btn btn-sm btn-success"
                            onClick={() => navigate("/admin/rfp/add")}
                          >
                            <i className="mdi mdi-plus"></i> Add RFP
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
                            <tr key={rfp.id}>
                              <td>{rfp.rfp_no}</td>
                              <td>{rfp.item_name}</td>
                              <td>{rfp.last_date}</td>
                              <td>{rfp.minimum_price}</td>
                              <td>{rfp.maximum_price}</td>
                              <td>
                                {rfp.status === "open" ? (
                                  <span className="badge badge-pill badge-success">
                                    {rfp.status}
                                  </span>
                                ) : (
                                  <span className="badge badge-pill badge-danger">
                                    {rfp.status}
                                  </span>
                                )}
                              </td>
                              <td className="d-flex align-items-center">
                                {rfp.status === "open" &&
                                  rfp.admin_id === user.user_id && (
                                    <button
                                      className="btn btn-danger btn-sm mr-1"
                                      onClick={() => handleCloseRFP(rfp.id)}
                                      disabled={closingId === rfp.id}
                                      style={{
                                        fontSize: "11px",
                                        padding: "2px 6px",
                                      }}
                                    >
                                      {closingId === rfp.id
                                        ? "Closing..."
                                        : "Close"}
                                    </button>
                                  )}
                                <button
                                  className="btn btn-info btn-sm"
                                  onClick={() =>
                                    navigate(`/admin/rfp/quotes/${rfp.id}`)
                                  }
                                  style={{
                                    fontSize: "11px",
                                    padding: "2px 6px",
                                  }}
                                >
                                  Quotes
                                </button>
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
