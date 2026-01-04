import Asidebar from "../components/Asidebar";
import NavDashboard from "../components/NavDashboard";

const Builder = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
            <Asidebar/>
            <main className="main-content">
               <NavDashboard title="Builder" />
                <div className="p-4">
                    <div className="mb-4">
                        <h4 className="fw-bold mb-1">Booking Form</h4>
                        <p className="text-muted mb-0">
                            Design a custom form to collect patient information during booking
                        </p>
                    </div>
                    <div className="row g-4">
                        <div className="col-lg-8">
                            <div className="card border-0 shadow-sm rounded-4">
                                <div className="card-header bg-white border-bottom d-flex align-items-center gap-2">
                                    <i className="fa fa-clipboard-list text-primary"></i>
                                    <h6 className="mb-0 fw-bold">Form Questions</h6>
                                </div>

                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center p-3 border rounded-3 mb-3">
                                        <div className="d-flex align-items-center gap-3">
                                            <span className="fw-bold text-primary">1.</span>
                                            <span className="fw-semibold">Are You Have Anemia??</span>
                                        </div>

                                        <div className="d-flex gap-2">
                                            <button className="btn btn-sm btn-outline-primary">
                                                <i className="fa fa-edit"></i>
                                            </button>
                                            <button className="btn btn-sm btn-outline-danger">
                                                <i className="fa fa-trash"></i>
                                            </button>
                                        </div>
                                    </div>
                                    <div className="d-flex justify-content-end gap-3 mt-4">
                                        <button className="btn btn-outline-danger px-4">
                                            Disable Form Requirement
                                        </button>
                                        <button className="btn btn-secondary px-4" disabled>
                                            <i className="fa fa-save me-1"></i> Save Changes
                                        </button>
                                    </div>

                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="card border-0 shadow-sm rounded-4">
                                <div className="card-header bg-white border-bottom d-flex align-items-center gap-2">
                                    <i className="fa fa-plus-circle text-primary"></i>
                                    <h6 className="mb-0 fw-bold">Add New Question</h6>
                                </div>
                                <div className="card-body">
                                    <div className="mb-3">
                                        <input type="text"
                                            className="form-control"
                                            placeholder="Enter question text"/>
                                    </div>
                                    <button className="btn btn-primary w-100">
                                        <i className="fa fa-plus me-1"></i> Add
                                    </button>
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

export default Builder;

