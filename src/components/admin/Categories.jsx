import { useState, useEffect } from "react";
import Navbar from "../Navbar";
import Sidebar from "../Sidebar";
import Pagination from "../Pagination";
import axiosInstance from "../../api/axiosInstance";

const ITEMS_PER_PAGE = 10;

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetchCategories(1, "", "");
  }, []);

  const fetchCategories = async (
    pageNum = currentPage,
    searchVal = search,
    statusVal = status,
  ) => {
    try {
      setLoading(true);
      const res = await axiosInstance.get("/categories", {
        params: {
          page: pageNum,
          limit: ITEMS_PER_PAGE,
          name: searchVal,
          status: statusVal,
        },
      });
      if (res.data.response === "success") {
        setCategories(res.data.data);
        setTotalPages(res.data.totalPages);
      }
    } catch (err) {
      setError("Failed to fetch categories");
    } finally {
      setLoading(false);
    }
  };

  const handleFilterSubmit = () => {
    setCurrentPage(1);
    fetchCategories(1, search, status);
  };

  const handleReset = () => {
    setSearch("");
    setStatus("");
    setCurrentPage(1);
    fetchCategories(1, "", "");
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    setFormError("");
    setSubmitting(true);

    try {
      const res = await axiosInstance.post("/categories", {
        name: newCategory,
      });
      if (res.data.response === "success") {
        setNewCategory("");
        setShowForm(false);
        fetchCategories(currentPage, search, status);
      } else {
        setFormError(res.data.message || "Failed to add category");
      }
    } catch (err) {
      setFormError(err.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleStatus = async (cat) => {
    try {
      const res = await axiosInstance.put(`/categories/${cat.id}`, {
        name: cat.name,
        status: cat.status === "active" ? "inactive" : "active",
      });
      if (res.data.response === "success") {
        fetchCategories(currentPage, search, status);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await axiosInstance.delete(`/categories/${id}`);
      if (res.data.response === "success") {
        fetchCategories(currentPage, search, status);
      }
    } catch (err) {
      console.log(err.response?.data?.message || err);
    }
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    fetchCategories(page, search, status);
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
                  <h4 className="mb-0 font-size-18">Categories</h4>
                  <div className="page-title-right">
                    <ol className="breadcrumb m-0">
                      <li className="breadcrumb-item">Home</li>
                      <li className="breadcrumb-item active">Categories</li>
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
                            placeholder="Search Category Name"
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
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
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
                        <div className="col-lg-6">
                          <h4 className="card-title">Categories</h4>
                        </div>
                        <div className="col-lg-6 text-right">
                          {!showForm && (
                            <button
                              className="btn btn-sm btn-success"
                              onClick={() => setShowForm(true)}
                            >
                              <i className="mdi mdi-plus"></i> Add Category
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    {showForm && (
                      <div className="card bg-light mb-3">
                        <div className="card-body">
                          <h5 className="card-title">Add New Category</h5>
                          {formError && (
                            <div className="alert alert-danger">
                              {formError}
                            </div>
                          )}
                          <form onSubmit={handleAddCategory}>
                            <div className="row">
                              <div className="col-lg-6">
                                <div className="form-group">
                                  <label>Category Name*</label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Category Name"
                                    value={newCategory}
                                    onChange={(e) =>
                                      setNewCategory(e.target.value)
                                    }
                                  />
                                </div>
                              </div>
                            </div>
                            <button
                              type="submit"
                              className="btn btn-primary"
                              disabled={submitting}
                            >
                              {submitting ? "Saving..." : "Save"}
                            </button>
                            <button
                              type="button"
                              className="btn btn-secondary ml-2"
                              onClick={() => {
                                setShowForm(false);
                                setNewCategory("");
                                setFormError("");
                              }}
                            >
                              Cancel
                            </button>
                          </form>
                        </div>
                      </div>
                    )}

                    {loading && <p>Loading...</p>}
                    {error && <div className="alert alert-danger">{error}</div>}

                    <div className="table-responsive">
                      <table className="table mb-0">
                        <thead>
                          <tr>
                            <th>S. No.</th>
                            <th>Category Name</th>
                            <th>Status</th>
                            <th>Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {!loading && categories.length === 0 && (
                            <tr>
                              <td colSpan="4" className="text-center">
                                No categories found
                              </td>
                            </tr>
                          )}
                          {categories.map((cat, index) => (
                            <tr key={cat.id}>
                              <td>
                                {(currentPage - 1) * ITEMS_PER_PAGE + index + 1}
                              </td>
                              <td>{cat.name}</td>
                              <td>
                                {cat.status === "active" ? (
                                  <span className="badge badge-pill badge-success">
                                    Active
                                  </span>
                                ) : (
                                  <span className="badge badge-pill badge-danger">
                                    Inactive
                                  </span>
                                )}
                              </td>
                              <td>
                                <button
                                  className={`btn btn-sm mr-2 ${cat.status === "active" ? "btn-danger" : "btn-success"}`}
                                  onClick={() => handleToggleStatus(cat)}
                                >
                                  {cat.status === "active"
                                    ? "Deactivate"
                                    : "Activate"}
                                </button>
                                <button
                                  className="btn btn-sm btn-danger"
                                  onClick={() => handleDelete(cat.id)}
                                >
                                  Delete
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

export default Categories;
