import Asidebar from "../components/Asidebar";
import NavDashboard from "../components/NavDashboard";

const Packages = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
            <Asidebar/>
            <main className="main-content">
               <NavDashboard title="Packages" />
                <div className="p-4">
                    <div className="card border-0 shadow-sm rounded-4 mb-4">
                        <div className="card-body text-center py-4">
                            <h3 className="fw-bold text-teal mb-0">Packages Management</h3>
                        </div>
                    </div>
                    <ul className="nav nav-tabs mb-4">
                        <li className="nav-item">
                            <a className="nav-link active fw-semibold" href="#">
                                <i className="bi bi-grid me-1"></i> My Packages
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link fw-semibold text-muted" href="#">
                                <i className="bi bi-bar-chart me-1"></i> Usage Analytics
                            </a>
                        </li>
                    </ul>
                    <div className="card border-0 shadow-sm rounded-4 mb-4">
                        <div className="card-body d-flex justify-content-between align-items-center">
                            <div>
                                <h5 className="fw-bold mb-1">
                                    <i className="bi bi-box me-1"></i> My Packages
                                </h5>
                                <small className="text-muted">
                                    Manage your service packages and pricing
                                </small>
                            </div>

                            <button className="btn btn-primary rounded-3">
                                <i className="bi bi-plus-lg me-1"></i> Add New Package
                            </button>
                        </div>
                    </div>
                    <div className="row g-4">
                        <div className="col-xl-4 col-lg-6">
                            <div className="card h-100 border border-info rounded-4 shadow-sm">
                                <div className="card-body d-flex flex-column">
                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        <h6 className="fw-bold mb-0">
                                            X-ray and Consultation Package
                                        </h6>
                                        <div>
                                            <i className="bi bi-pencil text-muted me-2 cursor-pointer"></i>
                                            <i className="bi bi-trash text-danger cursor-pointer"></i>
                                        </div>
                                    </div>
                                    <p className="text-muted small flex-grow-1">
                                        One X-ray (e.g. spine, knee, etc), orthopedic doctor
                                        interpretation, written report and treatment plan.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center pt-3 border-top small">
                                        <span className="text-success fw-bold">
                                            <i className="bi bi-currency-exchange me-1"></i> EGP 12131
                                        </span>
                                        <span className="text-muted">
                                            <i className="bi bi-calendar3 me-1"></i> 12 days
                                        </span>
                                        <span className="text-muted">
                                            <i className="bi bi-grid-3x3-gap me-1"></i> 0 services
                                        </span>
                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className="col-xl-4 col-lg-6">
                            <div className="card h-100 border border-info rounded-4 shadow-sm">
                                <div className="card-body d-flex flex-column">

                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        <h6 className="fw-bold mb-0">Sports Injury Package</h6>
                                        <div>
                                            <i className="bi bi-pencil text-muted me-2"></i>
                                            <i className="bi bi-trash text-danger"></i>
                                        </div>
                                    </div>

                                    <p className="text-muted small flex-grow-1">
                                        Imaging (X-ray or MRI referral), recovery tracking
                                        and 3 follow-ups.
                                    </p>

                                    <div className="d-flex justify-content-between align-items-center pt-3 border-top small">
                                        <span className="text-success fw-bold">EGP 200</span>
                                        <span className="text-muted">30 days</span>
                                        <span className="text-muted">0 services</span>
                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className="col-xl-4 col-lg-6">
                            <div className="card h-100 border border-info rounded-4 shadow-sm">
                                <div className="card-body d-flex flex-column">

                                    <div className="d-flex justify-content-between align-items-start mb-3">
                                        <h6 className="fw-bold mb-0">General Consultation</h6>
                                        <div>
                                            <i className="bi bi-pencil text-muted me-2"></i>
                                            <i className="bi bi-trash text-danger"></i>
                                        </div>
                                    </div>

                                    <p className="text-muted small flex-grow-1">
                                        General consultation package with unlimited access
                                        during the active period.
                                    </p>

                                    <div className="d-flex justify-content-between align-items-center pt-3 border-top small">
                                        <span className="text-success fw-bold">EGP 234</span>
                                        <span className="text-muted">No expiry</span>
                                        <span className="text-muted">0 services</span>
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

export default Packages;

