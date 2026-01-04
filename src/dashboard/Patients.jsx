import Asidebar from "../components/Asidebar";
import NavDashboard from "../components/NavDashboard";

const Patients = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
            <Asidebar/>
            <main className="main-content">
               <NavDashboard title="Patients" />
                <div className="p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                        <div className="input-group" style={{ maxWidth: "320px" }}>
                            <span className="input-group-text bg-white">
                                <i className="fa fa-search text-muted"></i>
                            </span>
                            <input type="text" className="form-control" placeholder="Search by patient name..."/>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                            <i className="fa fa-hospital text-primary"></i>
                            <select className="form-select">
                                <option>All Clinics</option>
                                <option>Clearview Orthopedics Clinic</option>
                                <option>Future Clinic</option>
                            </select>
                        </div>
                    </div>
                    <ul className="nav nav-tabs border-0" role="tablist">
                        <li className="nav-item">
                            <a className="nav-link active" data-bs-toggle="tab" href="#Active"role="tab">
                                Active Patients
                                <span className="badge bg-success ms-1">19</span>
                            </a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link text-muted" data-bs-toggle="tab" href="#Inactive"role="tab">
                                Inactive Patients
                            </a>
                        </li>
                    </ul>
                    <div className="tab-content mt-4">
                        <div className="tab-pane fade show active" id="Active" role="tabpanel">
                            <div className="row g-4">
                                <div className="col-xl-4 col-md-6">
                                    <div className="card border-0 shadow-sm h-100 rounded-4">
                                        <div className="card-body mx-4">
                                            <div className="d-flex justify-content-between align-items-start mb-3">
                                                <div className="d-flex align-items-center gap-4 pt-4">
                                                    <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                                                        style={{ width: "58px", height: "58px" }}>
                                                        A
                                                    </div>
                                                    <div>
                                                        <div className="fw-bold text-dark">aftah aftah</div>
                                                        <small className="text-muted">ID: #baba769c</small>
                                                    </div>
                                                </div>
                                                <span className="text-success">● Active</span>
                                            </div>
                                            <div className="bg-light rounded-3 p-3 mb-3 text-dark">
                                                <div className="d-flex align-items-center mb-3">
                                                    <i className="fa fa-envelope text-primary me-2"></i>
                                                    <small>aaftah755@gmail.com</small>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <i className="fa fa-hospital text-success me-2"></i>
                                                    <small>N/A Clinic</small>
                                                </div>
                                            </div>
                                            <div className="border rounded-3 p-3 mb-3 text-center">
                                                <div className="text-muted small mb-1">Skip Count</div>
                                                <span className="badge bg-success">0</span>
                                            </div>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    Status:
                                                    <span className="badge bg-success">Active</span>
                                                </div>
                                                <a href="#" className="text-decoration-none text-muted small">
                                                    Click to view details
                                                </a>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-4 col-md-6">
                                    <div className="card border-0 shadow-sm h-100 rounded-4">
                                        <div className="card-body mx-4">
                                            <div className="d-flex justify-content-between align-items-start mb-3">
                                                <div className="d-flex align-items-center gap-4 pt-4">
                                                    <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                                                        style={{ width:"58px", height: "58px" }}>
                                                        A
                                                    </div>
                                                    <div>
                                                        <div className="fw-bold text-dark">aftah aftah</div>
                                                        <small className="text-muted">ID: #baba769c</small>
                                                    </div>
                                                </div>
                                                <span className="text-success">● Active</span>
                                            </div>
                                            <div className="bg-light rounded-3 p-3 mb-3 text-dark">
                                                <div className="d-flex align-items-center mb-3">
                                                    <i className="fa fa-envelope text-primary me-2"></i>
                                                    <small>aaftah755@gmail.com</small>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <i className="fa fa-hospital text-success me-2"></i>
                                                    <small>N/A Clinic</small>
                                                </div>
                                            </div>
                                            <div className="border rounded-3 p-3 mb-3 text-center">
                                                <div className="text-muted small mb-1">Skip Count</div>
                                                <span className="badge bg-success">0</span>
                                            </div>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    Status:
                                                    <span className="badge bg-success">Active</span>
                                                </div>
                                                <a href="#" className="text-decoration-none text-muted small">
                                                    Click to view details
                                                </a>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                                <div className="col-xl-4 col-md-6">
                                    <div className="card border-0 shadow-sm h-100 rounded-4">
                                        <div className="card-body mx-4">
                                            <div className="d-flex justify-content-between align-items-start mb-3">
                                                <div className="d-flex align-items-center gap-4 pt-4">
                                                    <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                                                        style={{ width:"58px", height: "58px" }}>
                                                        A
                                                    </div>
                                                    <div>
                                                        <div className="fw-bold text-dark">aftah aftah</div>
                                                        <small className="text-muted">ID: #baba769c</small>
                                                    </div>
                                                </div>
                                                <span className="text-success">● Active</span>
                                            </div>
                                            <div className="bg-light rounded-3 p-3 mb-3 text-dark">
                                                <div className="d-flex align-items-center mb-3">
                                                    <i className="fa fa-envelope text-primary me-2"></i>
                                                    <small>aaftah755@gmail.com</small>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <i className="fa fa-hospital text-success me-2"></i>
                                                    <small>N/A Clinic</small>
                                                </div>
                                            </div>
                                            <div className="border rounded-3 p-3 mb-3 text-center">
                                                <div className="text-muted small mb-1">Skip Count</div>
                                                <span className="badge bg-success">0</span>
                                            </div>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    Status:
                                                    <span className="badge bg-success">Active</span>
                                                </div>
                                                <a href="#" className="text-decoration-none text-muted small">
                                                    Click to view details
                                                </a>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            </div>    
                        </div>
                        <div className="tab-pane fade" id="Inactive" role="tabpanel">
                            <div className="row g-4">
                                <div className="col-xl-4 col-md-6">
                                    <div className="card border-0 shadow-sm h-100 rounded-4">
                                        <div className="card-body mx-4">
                                            <div className="d-flex justify-content-between align-items-start mb-3">
                                                <div className="d-flex align-items-center gap-4 pt-4">
                                                    <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                                                        style={{ width:"58px", height: "58px" }}>
                                                        A
                                                    </div>
                                                    <div>
                                                        <div className="fw-bold text-dark">aftah aftah</div>
                                                        <small className="text-muted">ID: #baba769c</small>
                                                    </div>
                                                </div>
                                                <span className="text-danger">● Inactive</span>
                                            </div>
                                            <div className="bg-light rounded-3 p-3 mb-3 text-dark">
                                                <div className="d-flex align-items-center mb-3">
                                                    <i className="fa fa-envelope text-primary me-2"></i>
                                                    <small>aaftah755@gmail.com</small>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <i className="fa fa-hospital text-success me-2"></i>
                                                    <small>N/A Clinic</small>
                                                </div>
                                            </div>
                                            <div className="border rounded-3 p-3 mb-3 text-center">
                                                <div className="text-muted small mb-1">Skip Count</div>
                                                <span className="badge bg-success">0</span>
                                            </div>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <div>
                                                    Status:
                                                    <span className="badge bg-danger">Active</span>
                                                </div>
                                                <a href="#" className="text-decoration-none text-muted small">
                                                    Click to view details
                                                </a>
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

export default Patients;

