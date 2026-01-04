import Asidebar from "../components/Asidebar";
import NavDashboard from "../components/NavDashboard";

const Clinics = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
            <Asidebar/>
            <main className="main-content">
               <NavDashboard title="Clinics" />
                <div className="p-4">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <p className="page-subtitle mb-0">
                            Manage your clinics, their locations and staff
                        </p>

                        <a href="#" className="btn btn-primary px-4" data-bs-toggle="modal" data-bs-target="#addClinicModal">
                            + Add New Clinic
                        </a>
                    </div>
                    <div className="filter-box mb-4">
                        <div className="row g-3 align-items-center">

                            <div className="col-lg-6 position-relative">
                                <i className="fa fa-search search-icon"></i>
                                <input type="text" className="form-control search-input"
                                    placeholder="Search clinics by name, address, email, or phone..."/>
                            </div>

                            <div className="col-lg-2">
                                <select className="form-select">
                                    <option>Name</option>
                                    <option>Date</option>
                                </select>
                            </div>

                            <div className="col-lg-2">
                                <select className="form-select">
                                    <option>A-Z</option>
                                    <option>Z-A</option>
                                </select>
                            </div>

                            <div className="col-lg-2">
                                <select className="form-select">
                                    <option>10 per page</option>
                                    <option>20 per page</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-check mt-3">
                            <input className="form-check-input" type="checkbox"/>
                            <label className="form-check-label">
                                Select All (9)
                            </label>
                        </div>
                    </div>
                    <div className="row g-4">
                        <div className="col-lg-4">
                            <div className="clinic-card">
                                <div className="clinic-card-header"></div>

                                <div className="clinic-card-body">
                                    <h5 className="fw-bold mb-3">Badr el mtamez</h5>

                                    <div className="clinic-info">
                                        <div className="info-row">
                                            <i className="fa fa-map-marker-alt"></i> 56 badr city
                                        </div>
                                        <div className="info-row">
                                            <i className="fa fa-phone"></i> 012-888-8222
                                        </div>
                                        <div className="info-row">
                                            <i className="fa fa-envelope"></i> Badr@Badr.com
                                        </div>
                                    </div>

                                    <div className="stats-box">
                                        <div className="stats-item green">
                                            <i className="fa fa-calendar"></i> 0 days
                                        </div>
                                        <div className="stats-item blue">
                                            <i className="fa fa-clock"></i> 0 slots
                                        </div>
                                    </div>

                                    <div className="mt-3">
                                        <button className="btn card-action btn-soft-primary mb-2" disabled>
                                            <i className="fa fa-edit me-1"></i> Edited by Center only
                                        </button>

                                        <button className="btn card-action btn-soft-danger" disabled>
                                            <i className="fa fa-trash me-1"></i> Deleted by Center only
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="clinic-card">
                                <div className="clinic-card-header"></div>

                                <div className="clinic-card-body">
                                    <h5 className="fw-bold mb-3">Cairo</h5>

                                    <div className="clinic-info">
                                        <div className="info-row">
                                            <i className="fa fa-map-marker-alt"></i> Cairo - Egypt
                                        </div>
                                        <div className="info-row">
                                            <i className="fa fa-phone"></i> 123-456-7890
                                        </div>
                                        <div className="info-row">
                                            <i className="fa fa-envelope"></i> c@gmail.com
                                        </div>
                                    </div>

                                    <div className="stats-box">
                                        <div className="stats-item green">
                                            <i className="fa fa-calendar"></i> 6 days
                                        </div>
                                        <div className="stats-item blue">
                                            <i className="fa fa-clock"></i> 2 slots
                                        </div>
                                    </div>

                                    <div className="mt-3">
                                        <button className="btn card-action btn-soft-primary mb-2" disabled>
                                            <i className="fa fa-edit me-1"></i> Edited by Center only
                                        </button>

                                        <button className="btn card-action btn-soft-danger" disabled>
                                            <i className="fa fa-trash me-1"></i> Deleted by Center only
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="clinic-card">
                                <div className="clinic-card-header"></div>

                                <div className="clinic-card-body">
                                    <h5 className="fw-bold mb-3">Clearview Orthopedics</h5>

                                    <div className="clinic-info">
                                        <div className="info-row">
                                            <i className="fa fa-map-marker-alt"></i>
                                            789 Clearview Blvd, Austin, TX
                                        </div>
                                        <div className="info-row">
                                            <i className="fa fa-phone"></i> +1 (555) 345-6789
                                        </div>
                                        <div className="info-row">
                                            <i className="fa fa-envelope"></i>
                                            appointments@clearviewortho.com
                                        </div>
                                    </div>

                                    <div className="stats-box">
                                        <div className="stats-item green">
                                            <i className="fa fa-calendar"></i> 4 days
                                        </div>
                                        <div className="stats-item blue">
                                            <i className="fa fa-clock"></i> 5 slots
                                        </div>
                                    </div>

                                    <div className="mt-3">
                                        <button className="btn card-action btn-soft-primary mb-2">
                                            <i className="fa fa-edit me-1"></i> Edit
                                        </button>

                                        <button className="btn card-action btn-soft-danger">
                                            <i className="fa fa-trash me-1"></i> Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    </div>
    <div className="modal fade" id="addClinicModal" tabindex="-1" aria-hidden="true">
        <div className="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content border-0 shadow">
                <div className="modal-header">
                    <h5 className="modal-title fw-bold">
                        <i className="fa fa-hospital text-primary me-2"></i>
                        Add New Clinic
                    </h5>
                    <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div className="modal-body">
                    <form>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                <span className="text-danger">*</span> Clinic Name
                            </label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="fa fa-hospital"></i>
                                </span>
                                <input type="text" className="form-control" maxlength="100"
                                    placeholder="Enter clinic name (e.g. City Medical Center)"/>
                            </div>
                            <div className="text-end small text-muted">0 / 100</div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                <span className="text-danger">*</span> Clinic Name (In Arabic)
                            </label>
                            <input type="text" className="form-control" maxlength="100"
                                placeholder="أدخل اسم العيادة"/>
                            <div className="text-end small text-muted">0 / 100</div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                <span className="text-danger">*</span> Email Address
                            </label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="fa fa-envelope"></i>
                                </span>
                                <input type="email" className="form-control" maxlength="255"
                                    placeholder="info@clinic.com"/>
                            </div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                <span className="text-danger">*</span> Phone Number
                            </label>
                            <div className="input-group">
                                <span className="input-group-text">
                                    <i className="fa fa-phone"></i>
                                </span>
                                <input type="text" className="form-control" placeholder="123-456-7890"/>
                            </div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Full Address
                            </label>
                            <textarea className="form-control" rows="3" maxlength="500"
                                    placeholder="Enter full address including street, city, and postal code"></textarea>
                            <div className="text-end small text-muted">0 / 500</div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                <span className="text-danger">*</span> Full Address (Arabic)
                            </label>
                            <textarea className="form-control" rows="3" maxlength="500"
                                    placeholder="أدخل العنوان بالكامل"></textarea>
                            <div className="text-end small text-muted">0 / 500</div>
                        </div>

                    </form>
                </div>
                <div className="modal-footer">
                    <button type="button" className="btn btn-light" data-bs-dismiss="modal">
                        Cancel
                    </button>
                    <button type="button" className="btn btn-primary px-4">
                        <i className="fa fa-plus me-1"></i> Create Clinic
                    </button>
                </div>

            </div>
        </div>
    </div>
    </>
  );
};

export default Clinics;

