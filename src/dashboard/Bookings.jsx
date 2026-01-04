import Asidebar from "../components/Asidebar";
import NavDashboard from "../components/NavDashboard";

const Bookings = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
            <Asidebar/>
            <main className="main-content">
               <NavDashboard title="Bookings" />
                <div className="p-4">
                    <div className="card border-0 shadow-sm rounded-4 mb-4">
                        <div className="card-body">
                            <ul className="nav nav-tabs border-0" role="tablist">
                                <li className="nav-item">
                                    <a className="nav-link active"
                                    data-bs-toggle="tab"
                                    href="#today"
                                    role="tab">
                                        <i className="fa fa-calendar-day me-1"></i> Today (0)
                                    </a>
                                </li>

                                <li className="nav-item">
                                    <a className="nav-link"
                                    data-bs-toggle="tab"
                                    href="#tomorrow"
                                    role="tab">
                                        <i className="fa fa-calendar-alt me-1"></i> Coming Tomorrow (0)
                                    </a>
                                </li>

                                <li className="nav-item">
                                    <a className="nav-link"
                                    data-bs-toggle="tab"
                                    href="#previous"
                                    role="tab">
                                        <i className="fa fa-history me-1"></i> Previous (0)
                                    </a>
                                </li>

                                <li className="nav-item">
                                    <a className="nav-link"
                                    data-bs-toggle="tab"
                                    href="#all"
                                    role="tab">
                                        <i className="fa fa-book me-1"></i> All Bookings (57)
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="tab-content mt-4">
                        <div className="tab-pane fade show active" id="today" role="tabpanel">
                            <div className="card border-0 shadow-sm rounded-4 mb-5">
                                <div className="card-body">
                                    <div className="d-flex align-items-center mb-3 gap-2">
                                        <i className="fa fa-filter text-muted"></i>
                                        <h6 className="mb-0 fw-bold">Filters & Search</h6>
                                    </div>

                                    <div className="row g-3 align-items-end">
                                        <div className="col-lg-4">
                                            <div className="input-group">
                                                <span className="input-group-text bg-white">
                                                    <i className="fa fa-search text-muted"></i>
                                                </span>
                                                <input type="text" className="form-control" placeholder="Search by patient name"/>
                                            </div>
                                        </div>

                                        <div className="col-lg-4">
                                            <select className="form-select">
                                                <option selected disabled>Filter by clinic</option>
                                                <option>Clinic A</option>
                                                <option>Clinic B</option>
                                            </select>
                                        </div>
                                        <div className="col-lg-4 d-grid">
                                            <button className="btn btn-info text-white">
                                                <i className="fa fa-sync me-1"></i> Reset Filters
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="text-center py-5">
                                <div className="mb-3">
                                    <i className="fa fa-calendar-times fa-3x text-primary"></i>
                                </div>
                                <h5 className="fw-bold">No Bookings Found</h5>
                                <p className="text-muted">
                                    Try adjusting your filters or check back later.
                                </p>
                            </div>  
                        </div>
                        <div className="tab-pane fade" id="all" role="tabpanel">
                            <div className="card border-0 shadow-sm rounded-4 mb-5">
                                <div className="card-body">
                                    <div className="d-flex align-items-center mb-3 gap-2">
                                        <i className="fa fa-filter text-muted"></i>
                                        <h6 className="mb-0 fw-bold">Filters & Search</h6>
                                    </div>
                                    <div className="align-items-end">
                                        <div className="input-group mb-3">
                                            <span className="input-group-text bg-white">
                                                <i className="fa fa-search text-muted"></i>
                                            </span>
                                            <input type="text" className="form-control" placeholder="Search by patient name" />
                                        </div>
                                        <select className="form-select mb-3">
                                            <option selected disabled>Filter by clinic</option>
                                            <option>Clinic A</option>
                                            <option>Clinic B</option>
                                        </select>
                                        <select className="form-select mb-3">
                                            <option selected disabled>Filter by status</option>
                                            <option>Completed</option>
                                            <option>Cancelled</option>
                                        </select>
                                        <div className="input-group row mb-3">
                                            <div className="col-lg-6">
                                                <input type="date" className="form-control" placeholder="Start Date"/>
                                            </div>
                                            <div className="col-lg-6">
                                                <input type="date" className="form-control" placeholder="End Date"/>
                                            </div>
                                        </div>

                                        <button className="btn btn-info text-white w-100">
                                            <i className="fa fa-sync me-1"></i> Reset Filters
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="row g-4 py-3">
                                <div className="col-xl-4 col-md-6">
                                    <div className="card border-success shadow-sm rounded-4 h-100">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between mb-3">
                                                <div className="d-flex align-items-center gap-2">
                                                    <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                                                        style={{ width: "40px", height: "40px" }}>
                                                        U
                                                    </div>
                                                    <div>
                                                        <div className="fw-bold">User km</div>
                                                        <small className="text-muted">
                                                            <i className="fa fa-map-marker-alt"></i> tester
                                                        </small>
                                                    </div>
                                                </div>
                                                <span className="text-success">
                                                    ✓ Completed
                                                </span>
                                            </div>
                                            <div className="qa-green rounded-3 p-3">
                                                <div className="mb-1">
                                                    <i className="fa fa-calendar me-1"></i> Sep 9, 2025
                                                </div>
                                                <div>
                                                    <i className="fa fa-clock me-1"></i> 5:30 AM - 4:30 PM
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-4 col-md-6">
                                    <div className="card border-danger shadow-sm rounded-4 h-100">
                                        <div className="card-body">
                                            <div className="d-flex justify-content-between mb-3">
                                                <div className="d-flex align-items-center gap-2">
                                                    <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                                                        style={{ width: "40px", height: "40px" }}>
                                                        U
                                                    </div>
                                                    <div>
                                                        <div className="fw-bold">User km</div>
                                                        <small className="text-muted">
                                                            <i className="fa fa-map-marker-alt"></i> tester
                                                        </small>
                                                    </div>
                                                </div>
                                                <span className="text-danger">
                                                    ⛔ Cancelled
                                                </span>
                                            </div>
                                            <div className="qa-red rounded-3 p-3">
                                                <div className="mb-1">
                                                    <i className="fa fa-calendar me-1"></i> Sep 9, 2025
                                                </div>
                                                <div>
                                                    <i className="fa fa-clock me-1"></i> 2:11 PM - 7:11 PM
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    </div>
    </>
  );
};

export default Bookings;

