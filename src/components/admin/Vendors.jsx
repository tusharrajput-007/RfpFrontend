import { useState, useEffect } from "react";
import Navbar from "../Navbar";
import Sidebar from "../Sidebar";
import Pagination from "../Pagination";
import axiosInstance from "../../api/axiosInstance";

const ITEMS_PER_PAGE = 10;

const Vendors = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [approvingId, setApprovingId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetchVendors(1, "", "");
  }, []);

  const fetchVendors = async (
    pageNum = currentPage,
    searchVal = search,
    statusVal = status,
  ) => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/vendorlist", {
        params: {
          page: pageNum,
          limit: ITEMS_PER_PAGE,
          name: searchVal,
          status: statusVal,
        },
      });
      if (res.data.response === "success") {
        setVendors(res.data.data);
        setTotalPages(res.data.totalPages);
      }
    } catch (err) {
      setError("Failed to fetch vendors");
    } finally {
      setLoading(false);
    }
  };

  const handleFilterSubmit = () => {
    setCurrentPage(1);
    fetchVendors(1, search, status);
  };

  const handleReset = () => {
    setSearch("");
    setStatus("");
    setCurrentPage(1);
    fetchVendors(1, "", "");
  };

  const handleApprove = async (userId) => {
    setApprovingId(userId);
    try {
      const res = await axiosInstance.put("/approvevendor", {
        user_id: userId,
        status: "approved",
      });
      if (res.data.response === "success") {
        fetchVendors(currentPage, search, status);
      }
    } catch (err) {
      console.log(err.response?.data?.message || err);
    } finally {
      setApprovingId(null);
    }
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    fetchVendors(page, search, status);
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
                  <h4 className="mb-0 font-size-18">Vendors List</h4>
                  <div className="page-title-right">
                    <ol className="breadcrumb m-0">
                      <li className="breadcrumb-item">Home</li>
                      <li className="breadcrumb-item active">Vendors</li>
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
                            placeholder="Search Vendor Name"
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
                          <option value="approved">Approved</option>
                          <option value="pending">Pending</option>
                        </select>
                      </div>
                      <div className="col-lg-4 col-md-4 text-right">
                        <button
                          className="btn btn-primary mb-2"
                          onClick={handleFilterSubmit}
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
                          <h4 className="card-title">Vendors</h4>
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
                            <th>Name</th>
                            <th>Email</th>
                            <th>Contact No</th>
                            <th>Status</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {!loading && vendors.length === 0 && (
                            <tr>
                              <td colSpan="6" className="text-center">
                                No vendors found
                              </td>
                            </tr>
                          )}
                          {vendors.map((vendor, index) => (
                            <tr key={vendor.user_id}>
                              <th scope="row">
                                {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                              </th>
                              <td>{vendor.name}</td>
                              <td>{vendor.email}</td>
                              <td>{vendor.mobile}</td>
                              <td>
                                {vendor.status === "approved" ? (
                                  <span className="badge badge-pill badge-success">
                                    {vendor.status}
                                  </span>
                                ) : (
                                  <span className="badge badge-pill badge-danger">
                                    {vendor.status}
                                  </span>
                                )}
                              </td>
                              <td>
                                {vendor.status !== "approved" && (
                                  <button
                                    className="btn btn-sm btn-primary"
                                    onClick={() =>
                                      handleApprove(vendor.user_id)
                                    }
                                    disabled={approvingId === vendor.user_id}
                                  >
                                    {approvingId === vendor.user_id
                                      ? "Approving..."
                                      : "Approve"}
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

export default Vendors;
