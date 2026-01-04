import Asidebar from "../components/Asidebar";
import NavDashboard from "../components/NavDashboard";

const Dashboard = () => {
  return (
    <>
      <div className="container-fluid">
        <div className="row">
            <Asidebar/>
            <main className="main-content">
               <NavDashboard title="Dashboard" />
                <div className="p-4">
                    <h4 className="mb-2 fw-bold">Welcome to DrEasy</h4>
                    <p className="text-muted mb-4">Here's what's happening across your clinics</p>
                    <div className="row g-4 mb-4">
                        <div className="col-md-3">
                            <div className="stat-card">
                                <p className="text-muted mb-1">Total Clinics</p>
                                <div className="stat-number">9</div>
                                <small className="text-success">+0 this month</small>
                                <i className="fa fa-hospital text-primary"></i>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="stat-card">
                                <p className="text-muted mb-1">Patients</p>
                                <div className="stat-number">20</div>
                                <small className="text-success">+0 this week</small>
                                <i className="fa fa-users text-success"></i>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="stat-card">
                                <p className="text-muted mb-1">Bookings</p>
                                <div className="stat-number">57</div>
                                <small className="text-success">+0 today</small>
                                <i className="fa fa-calendar-check text-warning"></i>
                            </div>
                        </div>

                        <div className="col-md-3">
                            <div className="stat-card">
                                <p className="text-muted mb-1">Available Hours</p>
                                <div className="stat-number">135</div>
                                <small className="text-muted">across clinics</small>
                                <i className="fa fa-clock text-purple"></i>
                            </div>
                        </div>
                    </div>

                    <div className="row g-4">
                        <div className="col-lg-8">
                            <div className="bg-white rounded shadow-sm p-4 text-dark">
                                <h5 className="mb-3">Recent Bookings</h5>

                                <div className="booking-item">
                                    <div>
                                        <strong>User km</strong>
                                        <div className="text-muted small">tester</div>
                                    </div>
                                    <div className="text-end">
                                        <div className="small text-muted">Sep 9, 05:30 AM</div>
                                        <span className="badge badge-soft-success">Completed</span>
                                    </div>
                                </div>

                                <div className="booking-item">
                                    <div>
                                        <strong>User km</strong>
                                        <div className="text-muted small">tester</div>
                                    </div>
                                    <div className="text-end">
                                        <div className="small text-muted">Sep 9, 02:11 PM</div>
                                        <span className="badge badge-soft-danger">Cancelled</span>
                                    </div>
                                </div>

                                <div className="booking-item">
                                    <div>
                                        <strong>User km</strong>
                                        <div className="text-muted small">tester</div>
                                    </div>
                                    <div className="text-end">
                                        <div className="small text-muted">Sep 9, 02:11 PM</div>
                                        <span className="badge badge-soft-danger">Cancelled</span>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="bg-white rounded shadow-sm p-4">
                                <h5 className="mb-3">Quick Actions</h5>

                                <a href="#" className="quick-action qa-blue">
                                    <i className="fa fa-hospital"></i> Add New Clinic
                                </a>

                                <a href="#" className="quick-action qa-green">
                                    <i className="fa fa-calendar-alt"></i> Manage Working Days
                                </a>

                                <a href="#" className="quick-action qa-yellow">
                                    <i className="fa fa-users"></i> Create Patient Form
                                </a>

                                <a href="#" className="quick-action qa-purple">
                                    <i className="fa fa-book"></i> View All Bookings
                                </a>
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

export default Dashboard;

