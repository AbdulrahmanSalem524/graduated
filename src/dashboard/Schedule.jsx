import Asidebar from "../components/Asidebar";
import NavDashboard from "../components/NavDashboard";

const Schedule = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
            <Asidebar/>
            <main className="main-content">
               <NavDashboard title="Schedule" />
                <div className="p-4">
                    <ul className="nav nav-tabs mb-4">
                        <li className="nav-item">
                            <a className="nav-link active" href="#">Working Days</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link text-muted" href="#">Vacations</a>
                        </li>
                    </ul>
                    <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                        <div>
                            <h4 className="fw-bold mb-1">Working Days</h4>
                            <p className="text-muted mb-0">Configure working days for each clinic</p>
                        </div>

                        <div className="d-flex gap-2">
                            <button className="btn btn-outline-secondary">
                                <i className="fa fa-upload me-1"></i> Upload Excel
                            </button>
                            <button className="btn btn-outline-secondary">
                                <i className="fa fa-file-excel me-1"></i> Excel
                            </button>
                            <button className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#workingDayModal">
                                <i className="fa fa-plus me-1"></i> Add Working Day
                            </button>
                        </div>
                    </div>
                    <div className="mb-4 d-flex align-items-center gap-2">
                        <i className="fa fa-hospital text-primary"></i>
                        <select className="form-select" style={{ maxWidth: "260px" }}>
                            <option>All Clinics</option>
                            <option>Badr el mtamez</option>
                            <option>Clearview Orthopedics</option>
                        </select>
                    </div>
                    <div className="card border-0 shadow-sm rounded-4 mb-4">
                        <div className="card-body">
                            <div className="fw-bold mb-3 d-flex align-items-center text-dark gap-2">
                                <i className="fa fa-hospital text-primary"></i>
                                Clearview Orthopedics
                            </div>
                            <hr className="my-3"/>
                            <div className="d-flex flex-wrap gap-3">
                                <div className="day-card disabled">
                                    <div className="day-left">
                                        <i className="fa fa-calendar text-warning"></i>
                                        <div>
                                            <div className="day-name">Sunday</div>
                                            <small className="text-muted">2 time slots</small>
                                        </div>
                                    </div>
                                    <div className="day-actions">
                                        <i className="fa fa-clock"></i>
                                        <i className="fa fa-times text-danger"></i>
                                        <i className="fa fa-trash text-danger"></i>
                                    </div>
                                </div>
                                <div className="day-card">
                                    <div className="day-left">
                                        <i className="fa fa-calendar text-warning"></i>
                                        <div>
                                            <div className="day-name">Monday</div>
                                            <small className="text-muted">2 time slots</small>
                                        </div>
                                    </div>
                                    <div className="day-actions">
                                        <i className="fa fa-clock"></i>
                                        <i className="fa fa-check text-success"></i>
                                        <i className="fa fa-trash text-danger"></i>
                                    </div>
                                </div>
                                <div className="day-card">
                                    <div className="day-left">
                                        <i className="fa fa-calendar text-warning"></i>
                                        <div>
                                            <div className="day-name">Friday</div>
                                            <small className="text-muted">1 time slot</small>
                                        </div>
                                    </div>
                                    <div className="day-actions">
                                        <i className="fa fa-clock"></i>
                                        <i className="fa fa-check text-success"></i>
                                        <i className="fa fa-trash text-danger"></i>
                                    </div>
                                </div>
                                <div className="day-card">
                                    <div className="day-left">
                                        <i className="fa fa-calendar text-warning"></i>
                                        <div>
                                            <div className="day-name">Friday</div>
                                            <small className="text-muted">1 time slot</small>
                                        </div>
                                    </div>
                                    <div className="day-actions">
                                        <i className="fa fa-clock"></i>
                                        <i className="fa fa-check text-success"></i>
                                        <i className="fa fa-trash text-danger"></i>
                                    </div>
                                </div>
                                <div className="day-card">
                                    <div className="day-left">
                                        <i className="fa fa-calendar text-warning"></i>
                                        <div>
                                            <div className="day-name">Friday</div>
                                            <small className="text-muted">1 time slot</small>
                                        </div>
                                    </div>
                                    <div className="day-actions">
                                        <i className="fa fa-clock"></i>
                                        <i className="fa fa-check text-success"></i>
                                        <i className="fa fa-trash text-danger"></i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <div className="modal fade" id="workingDayModal" tabindex="-1" aria-hidden="true">
                    <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
                        <div className="modal-content border-0 shadow-lg">
                            <div className="modal-header">
                                <div>
                                    <h5 className="modal-title fw-bold">Add Working Day with Time Slots</h5>
                                    <small className="text-muted">
                                        Configure a new working day and its availability hours for a clinic
                                    </small>
                                </div>
                                <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                            </div>
                            <div className="modal-body">
                                <div className="card border mb-4">
                                    <div className="card-body">
                                        <h6 className="fw-semibold mb-3">Working Day Details</h6>
                                        <div className="row g-3">
                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold">
                                                    <span className="text-danger">*</span> Clinic
                                                </label>
                                                <select className="form-select">
                                                    <option selected disabled>Select clinic</option>
                                                    <option>Clinic A</option>
                                                    <option>Clinic B</option>
                                                </select>
                                            </div>
                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold">
                                                    <span className="text-danger">*</span> Day
                                                </label>
                                                <select className="form-select">
                                                    <option>Sunday</option>
                                                    <option>Monday</option>
                                                    <option>Tuesday</option>
                                                    <option>Wednesday</option>
                                                    <option>Thursday</option>
                                                    <option>Friday</option>
                                                    <option>Saturday</option>
                                                </select>
                                            </div>
                                            <div className="col-12">
                                                <div className="form-check mt-2">
                                                    <input className="form-check-input" type="checkbox" checked />
                                                    <label className="form-check-label fw-semibold">
                                                        Active
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="card border">
                                    <div className="card-body">
                                        <h6 className="fw-semibold mb-3">Availability Hours</h6>
                                        <div className="row g-3 align-items-end">
                                            <div className="col-md-4">
                                                <label className="form-label fw-semibold">
                                                    <span className="text-danger">*</span> Start Time
                                                </label>
                                                <input type="time" className="form-control" />
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label fw-semibold">
                                                    <span className="text-danger">*</span> End Time
                                                </label>
                                                <input type="time" className="form-control" />
                                            </div>
                                            <div className="col-md-4">
                                                <label className="form-label fw-semibold">
                                                    Max Patients
                                                </label>
                                                <input type="number" className="form-control" placeholder="No limit"/>
                                            </div>
                                        </div>
                                        <div className="mt-4">
                                            <button type="button" className="btn btn-info w-100 text-white">
                                                <i className="fa fa-plus me-1"></i> Add Time Slot
                                            </button>
                                        </div>

                                    </div>
                                </div>

                            </div>
                            <div className="modal-footer">
                                <button className="btn btn-light" data-bs-dismiss="modal">Cancel</button>
                                <button className="btn btn-secondary" disabled>
                                    Add Working Day with Time Slots
                                </button>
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

export default Schedule;

