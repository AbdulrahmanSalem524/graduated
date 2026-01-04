import Asidebar from "../components/Asidebar";
import NavDashboard from "../components/NavDashboard";

const Subscription = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
            <Asidebar/>
            <main className="main-content">
               <NavDashboard title="Subscription" />
                <div className="p-4">
                    <h3 className="fw-bold mb-4">Subscription</h3>
                    <ul className="nav nav-tabs mb-5" id="subscriptionTabs" role="tablist">
                        <li className="nav-item" role="presentation">
                            <button className="nav-link active" id="plans-tab" data-bs-toggle="tab"
                                data-bs-target="#plans" type="button" role="tab">
                                <i className="fa fa-star me-1"></i> Available Plans
                            </button>
                        </li>
                        <li className="nav-item" role="presentation">
                            <button className="nav-link" id="current-tab" data-bs-toggle="tab"
                                data-bs-target="#current" type="button" role="tab">
                                <i className="fa fa-calendar me-1"></i> My Subscription
                            </button>
                        </li>
                        <li className="nav-item" role="presentation">
                            <button className="nav-link" id="history-tab" data-bs-toggle="tab"
                                data-bs-target="#history" type="button" role="tab">
                                <i className="fa fa-history me-1"></i> Subscription History
                            </button>
                        </li>
                    </ul>
                    <div className="tab-content">
                        <div className="tab-pane fade show active" id="plans" role="tabpanel">
                            <div className="row g-4">

                                <div className="col-md-4">
                                    <div className="card h-100 shadow-sm text-center p-4">
                                        <h5 className="fw-bold">Smart Start</h5>
                                        <h2 className="text-primary my-3">800 EGP</h2>
                                        <p className="text-muted">per month</p>
                                        <ul className="list-unstyled text-start small">
                                            <li>✔ Patient registration</li>
                                            <li>✔ Online booking</li>
                                            <li>✔ Basic notifications</li>
                                        </ul>
                                        <button className="btn btn-warning w-100 mt-3">
                                            Downgrade to Smart Start
                                        </button>
                                    </div>
                                </div>

                                <div className="col-md-4">
                                    <div className="card h-100 shadow border-warning text-center p-4">
                                        <span className="badge bg-warning mb-2">Current Plan</span>
                                        <h5 className="fw-bold">Pro Clinic</h5>
                                        <h2 className="text-warning my-3">1,300 EGP</h2>
                                        <p className="text-muted">per month</p>
                                        <ul className="list-unstyled text-start small">
                                            <li>✔ Everything in Smart Start</li>
                                            <li>✔ AI reports</li>
                                            <li>✔ WhatsApp follow-up</li>
                                            <li>✔ Analytics dashboard</li>
                                        </ul>
                                        <button className="btn btn-light w-100 mt-3" disabled>
                                            Current Plan
                                        </button>
                                    </div>
                                </div>

                                <div className="col-md-4">
                                    <div className="card h-100 shadow-sm text-center p-4">
                                        <h5 className="fw-bold">Elite Care</h5>
                                        <h2 className="text-success my-3">2,000 EGP</h2>
                                        <p className="text-muted">per month</p>
                                        <ul className="list-unstyled text-start small">
                                            <li>✔ Everything in Pro Clinic</li>
                                            <li>✔ Multi-user access</li>
                                            <li>✔ Priority support</li>
                                        </ul>
                                        <button className="btn btn-success w-100 mt-3">
                                            Upgrade to Elite Care
                                        </button>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className="tab-pane fade" id="current" role="tabpanel">
                            <div className="card shadow-sm p-4">
                                <h5 className="fw-bold mb-3">
                                    <i className="fa fa-trophy me-2"></i> Current Subscription
                                </h5>

                                <div className="mb-3">
                                    <label className="fw-bold">Subscription Progress</label>
                                    <div className="progress mt-2">
                                        <div className="progress-bar bg-success" style={{ width: "0%" }}></div>
                                    </div>
                                    <small className="text-muted">310 days remaining</small>
                                </div>

                                <div className="row mt-4">
                                    <div className="col-md-6">
                                        <div className="p-4 bg-primary text-white rounded">
                                            <h5>Pro Clinic</h5>
                                            <p className="mb-0">Monthly Price</p>
                                            <h3>1,300 EGP</h3>
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <p><strong>Start:</strong> October 9, 2026</p>
                                        <p><strong>End:</strong> November 9, 2026</p>
                                        <span className="badge bg-success">Active</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="tab-pane fade" id="history" role="tabpanel">
                            <div className="card shadow-sm p-4 mb-3">
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <h6 className="fw-bold mb-1">Pro Clinic</h6>
                                        <small className="text-muted">Monthly</small>
                                    </div>
                                    <div className="text-end">
                                        <strong>EGP 1300</strong>
                                        <div className="small">
                                            Oct 9, 2026 → Nov 9, 2026
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="card shadow-sm p-4 mb-3">
                                <div className="d-flex justify-content-between">
                                    <div>
                                        <h6 className="fw-bold mb-1">Pro Clinic</h6>
                                        <small className="text-muted">Monthly</small>
                                    </div>
                                    <div className="text-end">
                                        <strong>EGP 1300</strong>
                                        <div className="small">
                                            Oct 9, 2026 → Nov 9, 2026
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

export default Subscription;

